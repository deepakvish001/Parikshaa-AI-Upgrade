const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is the camp that camp i is joined to, for i = 2..n. Each query is [a, b, c].
function firstMeeting(n, parent, queries) {
  const depth = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const head = new Int32Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
  for (let i = n; i >= 2; i--) {
    const p = parent[i];
    size[p] += size[i];
    if (heavy[p] === 0 || size[i] > size[heavy[p]]) heavy[p] = i;
  }
  for (let i = 2; i <= n; i++) head[i] = heavy[parent[i]] === i ? head[parent[i]] : i;
  const dist = (u, v) => {
    const total = depth[u] + depth[v];
    while (head[u] !== head[v]) {
      if (depth[head[u]] < depth[head[v]]) [u, v] = [v, u];
      u = parent[head[u]];
    }
    return total - 2 * Math.min(depth[u], depth[v]);
  };
  return queries.map(([a, b, c]) => {
    const x = dist(a, c);
    return dist(c, b) <= dist(a, b) ? (x + 1) >> 1 : -1;
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const queries = [];
for (let j = 0; j < q; j++) queries.push(data.slice(n + 1 + 3 * j, n + 4 + 3 * j));
console.log(firstMeeting(n, parent, queries).join("\n"));
