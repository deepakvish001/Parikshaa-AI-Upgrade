const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const halfOf = (dx, dy) => (dy > 0 || (dy === 0 && dx > 0) ? 0 : 1);

function firstTrue(low, high, test) {
  while (low < high) {
    const mid = (low + high) >> 1;
    if (test(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

// The posts are anticlockwise. Return [left1, right1, left2, right2, ...].
function countSides(x, y, ax, ay, bx, by) {
  const n = x.length;
  let start = 0;
  for (let i = 1; i < n; i++)
    if (y[i] < y[start] || (y[i] === y[start] && x[i] < x[start])) start = i;
  x = x.slice(start).concat(x.slice(0, start));
  y = y.slice(start).concat(y.slice(0, start));
  const firstFrom = (dx, dy) => {
    const h = halfOf(dx, dy);
    return firstTrue(0, n, (i) => {
      const ex = x[(i + 1) % n] - x[i], ey = y[(i + 1) % n] - y[i];
      const eh = halfOf(ex, ey);
      return !(eh < h || (eh === h && ex * dy - ey * dx > 0));
    }) % n;
  };
  const out = [];
  for (let j = 0; j < ax.length; j++) {
    const dx = bx[j] - ax[j], dy = by[j] - ay[j];
    const lowest = firstFrom(dx, dy), highest = firstFrom(-dx, -dy);
    const rise = (highest - lowest + n) % n, fall = n - rise;
    const value = (i) => dx * (y[i % n] - ay[j]) - dy * (x[i % n] - ax[j]);
    const up = (t) => value(lowest + t), down = (s) => value(highest + s);
    let left = rise + 1 - firstTrue(0, rise + 1, (t) => up(t) > 0);
    left += firstTrue(1, fall, (s) => down(s) <= 0) - 1;
    let right = firstTrue(0, rise + 1, (t) => up(t) >= 0);
    right += fall - firstTrue(1, fall, (s) => down(s) < 0);
    out.push(left, right);
  }
  return out;
}

const [n, q] = data;
const x = [], y = [], ax = [], ay = [], bx = [], by = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
for (let i = 0; i < q; i++) {
  const at = 2 + 2 * n + 4 * i;
  ax.push(data[at]);
  ay.push(data[at + 1]);
  bx.push(data[at + 2]);
  by.push(data[at + 3]);
}
const out = countSides(x, y, ax, ay, bx, by);
const lines = [];
for (let i = 0; i < q; i++) lines.push(`${out[2 * i]} ${out[2 * i + 1]}`);
console.log(lines.join("\n"));
