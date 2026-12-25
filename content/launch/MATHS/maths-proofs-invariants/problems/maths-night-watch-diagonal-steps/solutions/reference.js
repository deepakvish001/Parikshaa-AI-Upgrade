const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// entry i is (t[i], x[i], y[i]). Return the 1-based number of the first impossible one, or 0.
function firstWrong(n, t, x, y) {
  let lastT = 0;
  let lastX = 0;
  let lastY = 0;
  for (let i = 0; i < n; i++) {
    const d = t[i] - lastT;
    const dx = Math.abs(x[i] - lastX);
    const dy = Math.abs(y[i] - lastY);
    if (dx > d || dy > d || (d - dx) % 2 !== 0 || (d - dy) % 2 !== 0) return i + 1;
    lastT = t[i];
    lastX = x[i];
    lastY = y[i];
  }
  return 0;
}

const n = data[0];
const t = [];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 3 * i]);
  x.push(data[2 + 3 * i]);
  y.push(data[3 + 3 * i]);
}
console.log(firstWrong(n, t, x, y));
