/* Cambio de idioma y botones para copiar el BibTeX. */
{
  const raiz = document.documentElement;

  /* Idioma */
  const poner = l => {
    raiz.lang = l;
    document.querySelector('.barra').setAttribute('aria-label', l === 'es' ? 'Principal' : 'Main');
    try { localStorage.setItem('idioma', l); } catch (e) {}
  };
  document.getElementById('idioma').addEventListener('click', () => poner(raiz.lang === 'es' ? 'en' : 'es'));

  /* Copiar BibTeX */
  for (const pre of document.querySelectorAll('.accesos pre')) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'copiar';
    const rotular = hecho => {
      b.innerHTML = hecho
        ? '<span class="en">Copied</span><span class="es">Copiado</span>'
        : '<span class="en">Copy</span><span class="es">Copiar</span>';
    };
    rotular(false);
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        rotular(true);
        setTimeout(() => rotular(false), 1800);
      } catch (e) {
        getSelection().selectAllChildren(pre);   /* si el navegador no deja copiar, lo deja seleccionado */
      }
    });
    pre.after(b);
  }
}
