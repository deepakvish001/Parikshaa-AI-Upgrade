const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// drivers[1..n], roads[i] = [a, b], closed = road numbers (1-based) in flood order, queries[i] = [u, k].
function lastSafe(n, drivers, roads, closed, queries) {
  const d = closed.length;
  const parent = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1), joined = new Int32Array(n + 1);
  const times = [], sums = [];
  for (let i = 0; i <= n; i++) {
    times.push([d]);
    sums.push([drivers[i]]);
  }
  function join(road, t) {
    let [a, b] = roads[road];
    while (parent[a]) a = parent[a];
    while (parent[b]) b = parent[b];
    if (a === b) return;
    if (size[a] < size[b]) [a, b] = [b, a];
    parent[b] = a;
    size[a] += size[b];
    const total = sums[a][sums[a].length - 1] + sums[b][sums[b].length - 1];
    joined[b] = sums[a].length;
    times[a].push(t);
    sums[a].push(total);
  }
  const flooded = new Uint8Array(roads.length);
  for (const r of closed) flooded[r - 1] = 1;
  for (let i = 0; i < roads.length; i++) if (!flooded[i]) join(i, d);
  for (let t = d - 1; t >= 0; t--) join(closed[t] - 1, t);
  return queries.map(([u, k]) => {
    let start = 0;
    while (u) {
      let lo = start, hi = sums[u].length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (sums[u][mid] >= k) hi = mid;
        else lo = mid + 1;
      }
      if (lo < sums[u].length) return times[u][lo];
      start = joined[u];
      u = parent[u];
    }
    return -1;
  });
}

let p = 0;
const next = () => data[p++];
const n = next(), m = next(), d = next(), q = next();
const drivers = [0];
for (let i = 0; i < n; i++) drivers.push(next());
const roads = [];
for (let i = 0; i < m; i++) roads.push([next(), next()]);
const closed = [];
for (let i = 0; i < d; i++) closed.push(next());
const queries = [];
for (let i = 0; i < q; i++) queries.push([next(), next()]);
console.log(lastSafe(n, drivers, roads, closed, queries).join("\n"));
