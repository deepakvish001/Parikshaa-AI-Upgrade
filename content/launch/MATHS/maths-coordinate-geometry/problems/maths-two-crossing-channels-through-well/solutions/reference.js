const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lineOf(dx, dy) {
  let a = Math.abs(dx);
  let b = Math.abs(dy);
  while (b) [a, b] = [b, a % b];
  dx /= a;
  dy /= a;
  if (dx < 0 || (dx === 0 && dy < 0)) {
    dx = -dx;
    dy = -dy;
  }
  return [dx + 0, dy + 0];
}

function mostTrees(wx, wy, x, y) {
  const seen = new Map();
  for (let i = 0; i < x.length; i++) {
    const key = lineOf(x[i] - wx, y[i] - wy).join(" ");
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  let best = 0;
  for (const [key, c] of seen) {
    const [a, b] = key.split(" ").map(Number);
    best = Math.max(best, c + (seen.get(lineOf(-b, a).join(" ")) || 0));
  }
  return best;
}

const [n, wx, wy] = data;
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[3 + 2 * i]);
  y.push(data[4 + 2 * i]);
}
console.log(mostTrees(wx, wy, x, y));
