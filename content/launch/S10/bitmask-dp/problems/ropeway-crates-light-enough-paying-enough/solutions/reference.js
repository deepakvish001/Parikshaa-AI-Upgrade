const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function subsets(w, f) {
  const out = [[0, 0]];
  for (let i = 0; i < w.length; i++) {
    const size = out.length;
    for (let k = 0; k < size; k++) out.push([out[k][0] + w[i], out[k][1] + f[i]]);
  }
  return out;
}

function lower(a, size, x) {
  let lo = 0;
  let hi = size;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Return how many sets have weight <= limit and fare >= target.
function countLoads(n, w, f, limit, target) {
  const half = n >> 1;
  const left = subsets(w.slice(0, half), f.slice(0, half));
  const right = subsets(w.slice(half), f.slice(half));
  left.sort((x, y) => y[0] - x[0]);
  right.sort((x, y) => x[0] - y[0]);
  const fares = Float64Array.from(right, (r) => r[1]).sort();
  let m = 0;
  for (let i = 0; i < fares.length; i++) if (m === 0 || fares[m - 1] !== fares[i]) fares[m++] = fares[i];
  const tree = new Int32Array(m + 1);
  let added = 0;
  let total = 0;
  for (const [weight, fare] of left) {
    const room = limit - weight;
    while (added < right.length && right[added][0] <= room) {
      for (let at = lower(fares, m, right[added][1]) + 1; at <= m; at += at & -at) tree[at]++;
      added++;
    }
    let low = 0;
    for (let at = lower(fares, m, target - fare); at > 0; at &= at - 1) low += tree[at];
    total += added - low;
  }
  return total;
}

const [n, limit, target] = data;
const w = [];
const f = [];
for (let i = 0; i < n; i++) {
  w.push(data[3 + 2 * i]);
  f.push(data[4 + 2 * i]);
}
console.log(String(countLoads(n, w, f, limit, target)));
