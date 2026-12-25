const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function litWall(xs, ys, e, x, y) {
  const f = e + 1 < xs.length ? e + 1 : 0;
  return (xs[f] - xs[e]) * (y - ys[e]) - (ys[f] - ys[e]) * (x - xs[e]) < 0;
}
function halfOf(bx, by, x, y) {
  const s = bx * y - by * x;
  return s > 0 || (s === 0 && bx * x + by * y > 0) ? 0 : 1;
}
function sliceOf(xs, ys, ox, oy, dx, dy) {
  const bx = 3 * xs[0] - ox, by = 3 * ys[0] - oy;
  const h = halfOf(bx, by, dx, dy);
  let low = 0, high = xs.length - 1;
  while (low < high) {
    const m = (low + high + 1) >> 1;
    const x = 3 * xs[m] - ox, y = 3 * ys[m] - oy;
    const g = halfOf(bx, by, x, y);
    if (g < h || (g === h && x * dy - y * dx >= 0)) low = m;
    else high = m - 1;
  }
  return low;
}
function stretchOf(xs, ys, ox, oy, x, y) {
  const n = xs.length, dx = 3 * x - ox, dy = 3 * y - oy;
  if (dx === 0 && dy === 0) return [0, 0];
  const inside = sliceOf(xs, ys, ox, oy, dx, dy);
  if (!litWall(xs, ys, inside, x, y)) return [0, 0];
  const dark = sliceOf(xs, ys, ox, oy, -dx, -dy);
  let low = 0, high = (inside - dark + n) % n;
  while (high - low > 1) {
    const m = (low + high) >> 1;
    if (litWall(xs, ys, (dark + m) % n, x, y)) high = m;
    else low = m;
  }
  const start = (dark + high) % n;
  low = 0;
  high = (dark - inside + n) % n;
  while (high - low > 1) {
    const m = (low + high) >> 1;
    if (litWall(xs, ys, (inside + m) % n, x, y)) low = m;
    else high = m;
  }
  return [start, (inside + high - start + n) % n];
}
// corners counter-clockwise, lamps at (a, b) and (c, d). Return [lit by one or more, lit by both].
function litSides(n, xs, ys, a, b, c, d) {
  const i = Math.floor(n / 3), j = Math.floor((2 * n) / 3);
  const ox = xs[0] + xs[i] + xs[j], oy = ys[0] + ys[i] + ys[j];
  const [s1, l1] = stretchOf(xs, ys, ox, oy, a, b);
  const [s2, l2] = stretchOf(xs, ys, ox, oy, c, d);
  const gap = (s2 - s1 + n) % n;
  const both = Math.max(0, Math.min(l1, gap + l2) - gap) + Math.max(0, Math.min(l1, gap + l2 - n));
  return [l1 + l2 - both, both];
}

const n = data[0], q = data[1];
const xs = [], ys = [];
for (let i = 0; i < n; i++) {
  xs.push(data[2 + 2 * i]);
  ys.push(data[3 + 2 * i]);
}
const out = [];
for (let k = 0, at = 2 + 2 * n; k < q; k++, at += 4) {
  out.push(litSides(n, xs, ys, data[at], data[at + 1], data[at + 2], data[at + 3]).join(" "));
}
console.log(out.join("\n"));
