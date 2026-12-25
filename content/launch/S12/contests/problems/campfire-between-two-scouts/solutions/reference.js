const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pts holds [x, y]. Return the number of blocked pairs.
function blockedPairs(n, fx, fy, pts) {
  const seen = new Map();
  let total = 0;
  for (const [x, y] of pts) {
    let dx = x - fx, dy = y - fy;
    let a = Math.abs(dx), b = Math.abs(dy);
    while (b !== 0) [a, b] = [b, a % b];
    dx /= a;
    dy /= a;
    total += seen.get((0 - dx) + " " + (0 - dy)) || 0;
    const key = (dx + 0) + " " + (dy + 0);
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  return total;
}

const [n, fx, fy] = data;
const pts = [];
for (let i = 0; i < n; i++) pts.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(String(blockedPairs(n, fx, fy, pts)));
