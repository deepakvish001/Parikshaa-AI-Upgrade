const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}
// Posts (x[k], y[k]) counter-clockwise. Return the number of fair ropes.
function fairRopes(n, x, y, d) {
  const xs = new Array(2 * n);
  const ys = new Array(2 * n);
  const area = new Array(2 * n).fill(0);
  const edge = new Array(2 * n).fill(0);
  for (let k = 0; k < 2 * n; k++) {
    xs[k] = x[k % n] - x[0];
    ys[k] = y[k % n] - y[0];
  }
  for (let k = 0; k + 1 < 2 * n; k++) {
    area[k + 1] = area[k] + (xs[k] * ys[k + 1] - ys[k] * xs[k + 1]);
    edge[k + 1] = edge[k] + common(xs[k + 1] - xs[k], ys[k + 1] - ys[k]);
  }
  const inside = (area[n] - edge[n] + 2) / 2;
  const diff = (i, j) => {
    const rope = common(xs[j] - xs[i], ys[j] - ys[i]);
    const twice = area[j] - area[i] + (xs[j] * ys[i] - ys[j] * xs[i]);
    const one = (twice - (edge[j] - edge[i] + rope) + 2) / 2;
    return 2 * one - inside + rope - 1;
  };
  let total = 0;
  let lo = 0;
  let hi = 0;
  for (let i = 0; i < n; i++) {
    const last = i + n - 2;
    lo = Math.max(lo, i + 2);
    while (lo <= last && diff(i, lo) < -d) lo++;
    hi = Math.max(hi, lo);
    while (hi <= last && diff(i, hi) <= d) hi++;
    total += hi - lo;
  }
  return total / 2;
}

const n = data[0];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(String(fairRopes(n, x, y, data[1])));
