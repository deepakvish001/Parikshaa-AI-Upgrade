const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// f[1..n] are the frequencies and parent[2..n] the parents. Return the values of modules 1..n.
function closestClash(n, k, f, parent) {
  const NONE = 1000000000;
  const vals = Int32Array.from([...new Set(f.slice(1))]).sort();
  const size = vals.length;
  const cap = 2000000;
  const left = new Int32Array(cap), right = new Int32Array(cap), low = new Int32Array(cap);
  let used = 0;
  const lower = (x) => {
    let lo = 0, hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const insert = (id, lo, hi, pos, d) => {
    if (id === 0) {
      id = ++used;
      low[id] = NONE;
    }
    if (d < low[id]) low[id] = d;
    if (lo === hi) return id;
    const mid = (lo + hi) >> 1;
    if (pos <= mid) left[id] = insert(left[id], lo, mid, pos, d);
    else right[id] = insert(right[id], mid + 1, hi, pos, d);
    return id;
  };
  const lowest = (id, lo, hi, from, to) => {
    if (id === 0 || to < lo || hi < from) return NONE;
    if (from <= lo && hi <= to) return low[id];
    const mid = (lo + hi) >> 1;
    return Math.min(lowest(left[id], lo, mid, from, to), lowest(right[id], mid + 1, hi, from, to));
  };
  const join = (a, b) => {
    if (a === 0 || b === 0) return a + b;
    if (low[b] < low[a]) low[a] = low[b];
    left[a] = join(left[a], left[b]);
    right[a] = join(right[a], right[b]);
    return a;
  };
  const depth = new Int32Array(n + 1);
  for (let v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
  const from = new Int32Array(n + 1), to = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) {
    from[v] = lower(f[v] - k);
    to[v] = lower(f[v] + k + 1) - 1;
  }
  const best = new Array(n + 1).fill(NONE), root = new Array(n + 1).fill(0);
  const items = Array.from({ length: n + 1 }, () => []);
  for (let v = n; v >= 1; v--) {
    const own = lowest(root[v], 0, size - 1, from[v], to[v]);
    if (own < NONE) best[v] = Math.min(best[v], own - depth[v]);
    root[v] = insert(root[v], 0, size - 1, lower(f[v]), depth[v]);
    items[v].push(v);
    const p = parent[v];
    if (!p) continue;
    if (items[p].length < items[v].length) {
      [items[p], items[v]] = [items[v], items[p]];
      [root[p], root[v]] = [root[v], root[p]];
    }
    let value = Math.min(best[p], best[v]);
    for (const x of items[v]) {
      const other = lowest(root[p], 0, size - 1, from[x], to[x]);
      if (other < NONE) value = Math.min(value, depth[x] + other - 2 * depth[p]);
    }
    best[p] = value;
    root[p] = join(root[p], root[v]);
    for (const x of items[v]) items[p].push(x);
    items[v] = null;
  }
  return best.slice(1).map((b) => (b < NONE ? b : -1));
}

const n = data[0], k = data[1];
const f = [0, ...data.slice(2, n + 2)];
const parent = [0, 0, ...data.slice(n + 2)];
console.log(closestClash(n, k, f, parent).join(" "));
