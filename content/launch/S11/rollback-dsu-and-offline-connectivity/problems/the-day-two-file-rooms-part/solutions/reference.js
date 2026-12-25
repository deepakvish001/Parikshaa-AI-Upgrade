const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Door i+1 joins doors[i] and is bricked on day i+1 if i+1 <= d.
function partDays(n, d, doors, pairs) {
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const stamp = new Int32Array(n + 1).fill(d + 1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  for (let i = doors.length; i >= 1; i--) {
    let [u, v] = doors[i - 1];
    while (parent[u] !== u) u = parent[u];
    while (parent[v] !== v) v = parent[v];
    if (u === v) continue;
    if (size[u] < size[v]) [u, v] = [v, u];
    parent[v] = u;
    size[u] += size[v];
    stamp[v] = Math.min(i, d + 1);
  }
  return pairs.map(([x, y]) => {
    let best = d + 1;
    while (x !== y) {
      if (size[x] > size[y]) [x, y] = [y, x];
      if (parent[x] === x) return 0;
      best = Math.min(best, stamp[x]);
      x = parent[x];
    }
    return best === d + 1 ? -1 : best;
  });
}

const [n, m, d, k] = data;
const doors = [];
for (let i = 0; i < m; i++) doors.push([data[4 + 2 * i], data[5 + 2 * i]]);
const pairs = [];
for (let i = 0; i < k; i++) pairs.push([data[4 + 2 * m + 2 * i], data[5 + 2 * m + 2 * i]]);
console.log(partDays(n, d, doors, pairs).join(" "));
