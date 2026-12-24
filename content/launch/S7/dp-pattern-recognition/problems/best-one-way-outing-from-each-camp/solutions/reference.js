const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds [a, b, w] with camps numbered from 0. Return n scores.
function bestOutings(v, edges) {
  const n = v.length;
  const near = Array.from({ length: n }, () => []);
  for (const [a, b, w] of edges) {
    near[a].push([b, w]);
    near[b].push([a, w]);
  }
  const order = [0];
  const parent = new Array(n).fill(-1);
  const cost = new Array(n).fill(0);
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const [x, w] of near[u]) {
      if (x !== parent[u]) {
        parent[x] = u;
        cost[x] = w;
        order.push(x);
      }
    }
  }
  const first = new Array(n).fill(0);
  const second = new Array(n).fill(0);
  const up = new Array(n).fill(0);
  for (let i = n - 1; i > 0; i--) {
    const u = order[i];
    const p = parent[u];
    const gain = v[u] + first[u] - cost[u];
    if (gain > first[p]) {
      second[p] = first[p];
      first[p] = gain;
    } else if (gain > second[p]) {
      second[p] = gain;
    }
  }
  for (let i = 1; i < n; i++) {
    const u = order[i];
    const p = parent[u];
    const mine = v[u] + first[u] - cost[u];
    const other = mine === first[p] ? second[p] : first[p];
    up[u] = Math.max(0, v[p] + Math.max(other, up[p]) - cost[u]);
  }
  return v.map((x, u) => x + Math.max(first[u], up[u]));
}

const n = data[0];
const edges = [];
for (let i = 0; i < n - 1; i++) {
  const k = n + 1 + 3 * i;
  edges.push([data[k] - 1, data[k + 1] - 1, data[k + 2]]);
}
console.log(bestOutings(data.slice(1, n + 1), edges).join(" "));
