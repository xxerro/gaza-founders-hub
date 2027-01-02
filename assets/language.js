(function () {
  const html = document.documentElement;
  const button = document.getElementById('language');
  let lang = 'ar';
  const setLanguage = (next) => {
    lang = next;
    html.lang = next;
    html.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar][data-en]').forEach(node => {
      node.textContent = node.dataset[next];
    });
    button.textContent = next === 'ar' ? 'English' : 'العربية';
    button.setAttribute('aria-label', next === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    button.setAttribute('lang', next === 'ar' ? 'en' : 'ar');
    document.querySelector('nav').setAttribute('aria-label', next === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
    document.title = next === 'ar' ? 'Gaza Founders Hub | شركات يملكها ويقودها شباب غزة' : 'Gaza Founders Hub | Youth-owned ventures';
  };
  button.addEventListener('click', () => setLanguage(lang === 'ar' ? 'en' : 'ar'));
  setLanguage('ar');
})();
