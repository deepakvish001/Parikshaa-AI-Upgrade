const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// trails[i] = [a, b]: a one-way trail from a to b. Return the number of pairs.
function countPairs(n, trails) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of trails) out[a].push(b);
  const order = new Int32Array(n + 1), low = new Int32Array(n + 1), zone = new Int32Array(n + 1);
  const edge = new Int32Array(n + 1), level = new Int32Array(n + 1), cnt = new Int32Array(n + 1);
  const stk = [], path = [];
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  let clock = 0, zones = 0, total = 0;
  for (let s = 1; s <= n; s++) {
    if (order[s]) continue;
    order[s] = low[s] = ++clock;
    stk.push(s);
    path.push(s);
    while (path.length > 0) {
      const u = path[path.length - 1];
      if (edge[u] < out[u].length) {
        const v = out[u][edge[u]++];
        if (!order[v]) {
          order[v] = low[v] = ++clock;
          stk.push(v);
          path.push(v);
        } else if (!zone[v]) low[u] = Math.min(low[u], order[v]);
        continue;
      }
      path.pop();
      if (path.length > 0) {
        const p = path[path.length - 1];
        low[p] = Math.min(low[p], low[u]);
      }
      if (low[u] !== order[u]) continue;
      zones++;
      const members = [];
      let w;
      do {
        w = stk.pop();
        zone[w] = zones;
        members.push(w);
      } while (w !== u);
      if (members.length < 2) continue;
      for (const x of members) level[x] = -1;
      level[u] = 0;
      const q = [u];
      let g = 0;
      for (let i = 0; i < q.length; i++) {
        const x = q[i];
        for (const y of out[x]) {
          if (zone[y] !== zones) continue;
          if (level[y] < 0) {
            level[y] = level[x] + 1;
            q.push(y);
          }
          g = gcd(g, Math.abs(level[x] + 1 - level[y]));
        }
      }
      for (const x of members) total += cnt[level[x] % g]++;
      for (const x of members) cnt[level[x] % g] = 0;
    }
  }
  return total;
}

const n = data[0], m = data[1];
const trails = [];
for (let i = 0; i < m; i++) trails.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(countPairs(n, trails)));
