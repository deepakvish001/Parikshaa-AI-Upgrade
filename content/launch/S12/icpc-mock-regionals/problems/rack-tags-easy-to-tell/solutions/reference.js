const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const SIZE = 1 << 17;

function nearest(n, d, a, backwards) {
  const tree = new Int32Array(2 * SIZE);
  const found = new Int32Array(n);
  for (let step = 1; step <= n; step++) {
    const i = backwards ? n - step : step - 1;
    let lo = Math.max(1, a[i] - d) + SIZE, hi = Math.min(SIZE - 1, a[i] + d) + 1 + SIZE, best = 0;
    while (lo < hi) {
      if (lo & 1) best = Math.max(best, tree[lo++]);
      if (hi & 1) best = Math.max(best, tree[--hi]);
      lo >>= 1;
      hi >>= 1;
    }
    found[i] = best;
    for (let node = a[i] + SIZE; node > 0; node >>= 1) tree[node] = step;
  }
  return found;
}

// a has n tags; order k asks about positions l[k]..r[k] (from 1).
function clearTags(n, q, d, a, l, r) {
  const left = nearest(n, d, a, false), right = nearest(n, d, a, true);
  const events = Array.from({ length: n + 2 }, () => []);
  for (let i = 1; i <= n; i++) {
    const low = left[i - 1];
    const high = right[i - 1] ? n + 1 - right[i - 1] : n + 1;
    events[low + 1].push([i, high, 1]);
    events[i + 1].push([i, high, -1]);
  }
  const asked = Array.from({ length: n + 1 }, () => []);
  for (let k = 0; k < q; k++) asked[l[k]].push(k);
  const fenwick = new Int32Array(n + 2);
  const out = new Array(q);
  for (let start = 1; start <= n; start++) {
    for (const [first, stop, sign] of events[start]) {
      for (let p = first; p <= n; p += p & -p) fenwick[p] += sign;
      for (let p = stop; p <= n; p += p & -p) fenwick[p] -= sign;
    }
    for (const k of asked[start]) {
      let total = 0;
      for (let p = r[k]; p > 0; p -= p & -p) total += fenwick[p];
      out[k] = total;
    }
  }
  return out;
}

const n = data[0], q = data[1], d = data[2];
const a = data.slice(3, 3 + n);
const l = [], r = [];
for (let k = 0; k < q; k++) {
  l.push(data[3 + n + 2 * k]);
  r.push(data[4 + n + 2 * k]);
}
console.log(clearTags(n, q, d, a, l, r).join(" "));
