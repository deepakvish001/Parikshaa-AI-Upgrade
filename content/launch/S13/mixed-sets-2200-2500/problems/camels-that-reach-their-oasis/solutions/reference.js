const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[v] for v = 2..n, cap[v] for v = 1..n; start, stop, size have m entries.
function mostCamels(n, parent, cap, m, start, stop, size) {
  const depth = new Int32Array(n + 1);
  for (let v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
  const left = new Int32Array(m + 1), right = new Int32Array(m + 1);
  const rank = new Int32Array(m + 1), key = new Int32Array(m + 1), alive = new Int32Array(m + 1);
  rank[0] = -1;
  const merge = (a, b) => {
    if (a === 0) return b;
    if (b === 0) return a;
    if (key[b] < key[a]) [a, b] = [b, a];
    right[a] = merge(right[a], b);
    if (rank[left[a]] < rank[right[a]]) [left[a], right[a]] = [right[a], left[a]];
    rank[a] = rank[right[a]] + 1;
    return a;
  };
  const root = new Int32Array(n + 1), total = new Float64Array(n + 1), ended = new Float64Array(n + 1);
  for (let i = 1; i <= m; i++) {
    const s = start[i - 1], e = stop[i - 1];
    key[i] = depth[e];
    alive[i] = size[i - 1];
    root[s] = merge(root[s], i);
    total[s] += alive[i];
    ended[e] += alive[i];
  }
  for (let v = n; v >= 1; v--) {
    let over = total[v] - cap[v];
    while (over > 0) {
      const i = root[v];
      const home = Math.min(over, alive[i]);
      alive[i] -= home;
      ended[stop[i - 1]] -= home;
      over -= home;
      if (alive[i] === 0) root[v] = merge(left[i], right[i]);
    }
    if (v === 1) break;
    total[parent[v]] += Math.min(total[v], cap[v]) - ended[v];
    root[parent[v]] = merge(root[parent[v]], root[v]);
  }
  let answer = 0;
  for (let i = 1; i <= m; i++) answer += alive[i];
  return answer;
}

const [n, m] = data;
const parent = [0, 0, ...data.slice(2, n + 1)];
const cap = [0, ...data.slice(n + 1, 2 * n + 1)];
const start = [], stop = [], size = [];
for (let i = 0; i < m; i++) {
  start.push(data[2 * n + 1 + 3 * i]);
  stop.push(data[2 * n + 2 + 3 * i]);
  size.push(data[2 * n + 3 + 3 * i]);
}
console.log(String(mostCamels(n, parent, cap, m, start, stop, size)));
