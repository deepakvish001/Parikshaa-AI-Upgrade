const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function turnOf(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

function hullOf(pts) {
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const out = [];
  for (const seq of [pts, pts.slice().reverse()]) {
    const base = out.length;
    for (const p of seq) {
      while (out.length >= base + 2 && turnOf(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
  }
  return out;
}

function shortestWall(xs, ys) {
  const h = hullOf(xs.map((x, i) => [x, ys[i]]));
  const m = h.length;
  if (m === 2) return Math.hypot(h[1][0] - h[0][0], h[1][1] - h[0][1]);
  let best = Infinity;
  let front = 1;
  let far = 1;
  let back = 1;
  for (let i = 0; i < m; i++) {
    const [ax, ay] = h[i];
    const ex = h[(i + 1) % m][0] - ax;
    const ey = h[(i + 1) % m][1] - ay;
    const along = (k) => ex * (h[k % m][0] - ax) + ey * (h[k % m][1] - ay);
    const high = (k) => ex * (h[k % m][1] - ay) - ey * (h[k % m][0] - ax);
    while (along(front + 1) >= along(front)) front++;
    if (i === 0) far = front;
    while (high(far + 1) >= high(far)) far++;
    if (i === 0) back = far;
    while (along(back + 1) <= along(back)) back++;
    best = Math.min(best, (along(front) - along(back) + 2 * high(far)) / Math.hypot(ex, ey));
  }
  return best;
}

const n = data[0];
const xs = [];
const ys = [];
for (let i = 0; i < n; i++) {
  xs.push(data[1 + 2 * i]);
  ys.push(data[2 + 2 * i]);
}
console.log(shortestWall(xs, ys).toFixed(9));
