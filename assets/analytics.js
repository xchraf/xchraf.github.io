(() => {
  // Fill in the two values from your Statcounter installation code.
  const project = '';
  const security = '';
  if (!/^\d+$/.test(project) || !/^[a-z0-9]+$/i.test(security)) return;

  const key = 'site-analytics-consent';
  const settings = document.querySelector('#privacy');
  let loaded = false;
  let consent = null;
  try {
    consent = localStorage.getItem(key);
  } catch {
    // The consent can still apply to the current page.
  }

  function startCounting() {
    if (loaded) return;
    loaded = true;
    window.sc_project = Number(project);
    window.sc_invisible = 1;
    window.sc_security = security;
    const script = document.createElement('script');
    script.src = 'https://www.statcounter.com/counter/counter.js';
    script.async = true;
    document.head.append(script);
  }

  const panel = document.createElement('section');
  panel.className = 'privacy-panel';
  panel.setAttribute('aria-label', 'Visitor analytics');
  panel.hidden = Boolean(consent);
  panel.innerHTML = '<p>Allow Statcounter to measure visits, including approximate country and time of visit? <a href="https://statcounter.com/about/legal/">Statcounter privacy information</a></p><button type="button" value="allow">Allow</button><button type="button" value="decline">Decline</button>';
  document.body.append(panel);
  settings.hidden = false;
  settings.addEventListener('click', () => {
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  panel.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const previous = consent;
    consent = event.target.value;
    try {
      localStorage.setItem(key, consent);
    } catch {
      // The preference will apply for the rest of the current page.
    }
    panel.hidden = true;
    settings.focus();
    if (consent === 'allow') startCounting();
    if (consent === 'decline' && previous === 'allow') {
      // Reload only if the new choice persisted so that the loaded script is discarded.
      try {
        if (localStorage.getItem(key) === 'decline') location.reload();
      } catch {
        // The script will be discarded on the next navigation.
      }
    }
  });

  if (consent === 'allow') startCounting();
})();
