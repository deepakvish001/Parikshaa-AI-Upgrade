const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i], y[i] are the posts, counter-clockwise. Return the number of good ordered pairs.
function countRopes(x, y, p, q) {
  const n = x.length;
  const rx = new Float64Array(2 * n);
  const ry = new Float64Array(2 * n);
  const pre = new Float64Array(2 * n);
  for (let t = 0; t < 2 * n; t++) {
    rx[t] = x[t % n] - x[0];
    ry[t] = y[t % n] - y[0];
    if (t > 0) pre[t] = pre[t - 1] + rx[t - 1] * ry[t] - ry[t - 1] * rx[t];
  }
  const most = pre[n] - q;
  let good = 0;
  let lo = 1;
  let hi = 1;
  for (let i = 0; i < n; i++) {
    lo = Math.max(lo, i + 1);
    hi = Math.max(hi, i + 1);
    while (lo < i + n && pre[lo] - pre[i] + rx[lo] * ry[i] - ry[lo] * rx[i] < p) lo++;
    while (hi < i + n && pre[hi] - pre[i] + rx[hi] * ry[i] - ry[hi] * rx[i] <= most) hi++;
    good += Math.max(0, hi - lo);
  }
  return good;
}

const [n, p, q] = data;
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[3 + 2 * i]);
  y.push(data[4 + 2 * i]);
}
console.log(String(countRopes(x, y, p, q)));
