const scene = document.getElementById('scene');
const tapZone = document.getElementById('tapZone');

let isAnimating = false;

function shoot() {
  if (isAnimating) return;
  isAnimating = true;

  scene.classList.add('shoot');

  window.setTimeout(() => {
    scene.classList.remove('shoot');
    isAnimating = false;
  }, 760);
}

tapZone.addEventListener('click', shoot);
window.addEventListener('keydown', (event) => {
  if (event.code === 'Space' || event.code === 'Enter') {
    event.preventDefault();
    shoot();
  }
});
