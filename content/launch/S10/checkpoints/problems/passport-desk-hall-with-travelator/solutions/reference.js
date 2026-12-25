const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i], c[i] belong to hall i + 1. edges holds [u, v, w] with halls numbered from 1. Return [total, hall].
function bestDesk(n, p, c, edges) {
  const near = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    near[u - 1].push([v - 1, w]);
    near[v - 1].push([u - 1, w]);
  }
  const parent = new Array(n).fill(-1), length = new Array(n).fill(0), order = [0];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const [to, w] of near[v]) {
      if (to !== parent[v]) {
        parent[to] = v;
        length[to] = w;
        order.push(to);
      }
    }
  }
  const sub = p.slice(), down = new Array(n).fill(0), depth = new Array(n).fill(0);
  const walk = new Array(n).fill(0), up = new Array(n).fill(0);
  const people = p.reduce((a, b) => a + b, 0);
  for (let i = 1; i < n; i++) {
    const v = order[i];
    depth[v] = depth[parent[v]] + length[v];
    walk[0] += p[v] * depth[v];
  }
  for (let i = n - 1; i > 0; i--) {
    const v = order[i], above = parent[v];
    sub[above] += sub[v];
    down[above] = Math.max(down[above], down[v], length[v] * sub[v]);
  }
  for (const v of order) {
    let first = 0, second = 0;
    for (const [to, w] of near[v]) {
      if (to === parent[v]) continue;
      const value = Math.max(down[to], w * sub[to]);
      if (value > first) {
        second = first;
        first = value;
      } else if (value > second) second = value;
    }
    for (const [to, w] of near[v]) {
      if (to === parent[v]) continue;
      const sibling = Math.max(down[to], w * sub[to]) === first ? second : first;
      up[to] = Math.max(w * (people - sub[to]), up[v], sibling);
      walk[to] = walk[v] + w * (people - 2 * sub[to]);
    }
  }
  let best = [Infinity, 0];
  for (let v = 0; v < n; v++) {
    const total = c[v] + walk[v] - Math.max(down[v], up[v]);
    if (total < best[0]) best = [total, v + 1];
  }
  return best;
}

const n = data[0];
const p = data.slice(1, n + 1), c = data.slice(n + 1, 2 * n + 1), edges = [];
for (let i = 2 * n + 1; i + 2 < data.length; i += 3) edges.push([data[i], data[i + 1], data[i + 2]]);
console.log(bestDesk(n, p, c, edges).join(" "));
