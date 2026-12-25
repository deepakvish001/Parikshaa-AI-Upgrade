const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[j] = [u, v, length], queries[i] = [s, t], zones 1..n. Return one answer for each query.
function minRanges(n, b, roads, queries) {
  const all = 2 * n;
  const group = new Int32Array(all), parent = new Int32Array(all), height = new Int32Array(all), depth = new Int32Array(all);
  const total = new Float64Array(all), need = new Float64Array(all);
  for (let i = 0; i < all; i++) group[i] = parent[i] = i;
  for (let i = 0; i < n; i++) total[i] = b[i];
  const find = (x) => {
    while (group[x] !== x) {
      group[x] = group[group[x]];
      x = group[x];
    }
    return x;
  };
  let node = n;
  for (const [u, v, w] of roads.slice().sort((a, c) => a[2] - c[2])) {
    const x = find(u - 1), y = find(v - 1);
    if (x === y) continue;
    total[node] = total[x] + total[y];
    height[node] = w;
    group[x] = group[y] = parent[x] = parent[y] = node;
    node++;
  }
  for (let x = node - 1; x >= 0; x--) {
    const p = parent[x];
    if (p !== x) {
      depth[x] = depth[p] + 1;
      need[x] = Math.max(0, height[p] - total[x]);
    }
  }
  const up = [parent.slice(0, node)], most = [need.slice(0, node)];
  for (let k = 1; k < 16; k++) {
    const jump = up[k - 1], best = most[k - 1];
    up.push(jump.map((j) => jump[j]));
    most.push(best.map((value, x) => Math.max(value, best[jump[x]])));
  }
  return queries.map(([s, t]) => {
    let x = s - 1, y = t - 1, best = 0;
    if (x === y) return 0;
    if (find(x) !== find(y)) return -1;
    for (let k = 15; k >= 0; k--) {
      if (depth[x] - (1 << k) >= depth[y]) {
        best = Math.max(best, most[k][x]);
        x = up[k][x];
      }
      if (depth[y] - (1 << k) >= depth[x]) y = up[k][y];
    }
    for (let k = 15; k >= 0; k--)
      if (up[k][x] !== up[k][y]) {
        best = Math.max(best, most[k][x]);
        x = up[k][x];
        y = up[k][y];
      }
    return Math.max(best, need[x]);
  });
}

const [n, m, q] = data;
const b = data.slice(3, 3 + n);
const roads = [], queries = [];
let at = 3 + n;
for (let i = 0; i < m; i++, at += 3) roads.push([data[at], data[at + 1], data[at + 2]]);
for (let i = 0; i < q; i++, at += 2) queries.push([data[at], data[at + 1]]);
console.log(minRanges(n, b, roads, queries).join("\n"));
