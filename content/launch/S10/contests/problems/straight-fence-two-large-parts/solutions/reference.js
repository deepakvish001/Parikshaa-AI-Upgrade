const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Posts are (x[i], y[i]), counter-clockwise. Return the number of allowed fences.
function countFences(n, k, x, y) {
  const px = new Float64Array(2 * n);
  const py = new Float64Array(2 * n);
  const area = new Float64Array(2 * n + 1);
  for (let t = 0; t < 2 * n; t++) {
    px[t] = x[t % n] - x[0];
    py[t] = y[t % n] - y[0];
  }
  for (let t = 0; t < 2 * n; t++) {
    const u = (t + 1) % n;
    area[t + 1] = area[t] + (px[t] * py[u] - px[u] * py[t]);
  }
  const total = area[n];
  let found = 0;
  let lo = 1;
  let hi = 1;
  for (let i = 0; i < n; i++) {
    const part = (j) => area[j] - area[i] + (px[j] * py[i] - px[i] * py[j]);
    if (lo <= i) lo = i + 1;
    while (lo < i + n && part(lo) < k) lo++;
    if (hi < lo) hi = lo;
    while (hi < i + n && part(hi) <= total - k) hi++;
    found += hi - lo;
  }
  return found / 2;
}

const n = data[0];
const k = data[1];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 * i + 2]);
  y.push(data[2 * i + 3]);
}
console.log(String(countFences(n, k, x, y)));
