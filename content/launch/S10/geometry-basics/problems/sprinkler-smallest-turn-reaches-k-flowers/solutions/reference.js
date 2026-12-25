const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function compare(ax, ay, bx, by) {
  const ha = ay > 0 || (ay == 0 && ax > 0) ? 0 : 1;
  const hb = by > 0 || (by == 0 && bx > 0) ? 0 : 1;
  if (ha !== hb) return ha - hb;
  let left = Number(ax) * Number(by), right = Number(ay) * Number(bx);
  // beyond 2^53 the Number products are only rounded, so settle close cases exactly
  if (Math.abs(left - right) <= (Math.abs(left) + Math.abs(right)) * 1e-9) {
    left = BigInt(ax) * BigInt(by);
    right = BigInt(ay) * BigInt(bx);
  }
  return left > right ? -1 : left < right ? 1 : 0;
}

// Plant i + 1 is at (x[i], y[i]). Return the number of the best first plant.
function bestFlower(k, x, y) {
  const n = x.length;
  const order = x.map((_, i) => i).sort((i, j) => compare(x[i], y[i], x[j], y[j]) || i - j);
  let bd = 0, bc = 0, answer = 0;
  for (let p = 0; p < n; p++) {
    const i = order[p];
    if (p > 0 && compare(x[order[p - 1]], y[order[p - 1]], x[i], y[i]) === 0) continue;
    const j = order[(p + k - 1) % n];
    const d = x[i] * x[j] + y[i] * y[j], c = x[i] * y[j] - y[i] * x[j];
    const way = answer === 0 ? -1 : compare(d, c, bd, bc);
    if (way < 0 || (way === 0 && i + 1 < answer)) {
      bd = d;
      bc = c;
      answer = i + 1;
    }
  }
  return answer;
}

const n = data[0], k = data[1];
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(bestFlower(k, x, y));
