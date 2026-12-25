const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function turnOf(a, b, c) {
  const left = (b[0] - a[0]) * (c[1] - a[1]);
  const right = (b[1] - a[1]) * (c[0] - a[0]);
  if (Math.abs(left - right) > 1e6) return left - right;
  const exact = BigInt(b[0] - a[0]) * BigInt(c[1] - a[1]) - BigInt(b[1] - a[1]) * BigInt(c[0] - a[0]);
  return Number(exact);
}

function gcdOf(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

function chainOf(pts) {
  const out = [];
  for (const p of pts) {
    while (out.length >= 2 && turnOf(out[out.length - 2], out[out.length - 1], p) < 0) out.pop();
    out.push(p);
  }
  return out;
}

function postsToAdd(xs, ys) {
  const pts = xs.map((x, i) => [x, ys[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const paths = [chainOf(pts)];
  if (pts.some((p) => turnOf(pts[0], pts[pts.length - 1], p) !== 0)) paths.push(chainOf(pts.slice().reverse()));
  let total = 0;
  for (const path of paths) {
    let start = path[0];
    let step = 0;
    let inner = 0;
    for (let i = 1; i < path.length; i++) {
      const p = path[i];
      const full = gcdOf(p[0] - start[0], p[1] - start[1]);
      step = gcdOf(step, full);
      if (i + 1 < path.length && turnOf(start, p, path[i + 1]) === 0) {
        inner++;
        continue;
      }
      total += full / step - 1 - inner;
      start = p;
      step = 0;
      inner = 0;
    }
  }
  return total;
}

const n = data[0];
const xs = [];
const ys = [];
for (let i = 0; i < n; i++) {
  xs.push(data[1 + 2 * i]);
  ys.push(data[2 + 2 * i]);
}
console.log(String(postsToAdd(xs, ys)));
