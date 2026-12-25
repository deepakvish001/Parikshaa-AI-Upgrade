const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// old tunnels u, v, w; offer j owns the next k[j] entries of a and c.
// Return the q smallest total costs.
function joinCosts(n, q, u, v, w, k, a, c) {
  const LOG = 14;
  const adj = Array.from({ length: n + 1 }, () => []);
  let base = 0;
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push([v[i], w[i]]);
    adj[v[i]].push([u[i], w[i]]);
    base += w[i];
  }
  const up = [new Array(n + 1).fill(1)], best = [new Array(n + 1).fill(0)];
  const depth = new Array(n + 1).fill(0), tin = new Array(n + 1).fill(0), size = new Array(n + 1).fill(1);
  const order = [], stack = [1];
  while (stack.length) {
    const x = stack.pop();
    tin[x] = order.length;
    order.push(x);
    for (const [y, cost] of adj[x]) {
      if (y !== up[0][x]) {
        up[0][y] = x;
        best[0][y] = cost;
        depth[y] = depth[x] + 1;
        stack.push(y);
      }
    }
  }
  for (let i = n - 1; i > 0; i--) size[up[0][order[i]]] += size[order[i]];
  for (let lv = 1; lv < LOG; lv++) {
    const p = up[lv - 1], val = best[lv - 1];
    up.push(p.map((x) => p[x]));
    best.push(val.map((t, x) => Math.max(t, val[p[x]])));
  }
  const lca = (x, y) => {
    if (depth[x] < depth[y]) [x, y] = [y, x];
    for (let lv = LOG - 1; lv >= 0; lv--) if (depth[x] - (1 << lv) >= depth[y]) x = up[lv][x];
    if (x === y) return x;
    for (let lv = LOG - 1; lv >= 0; lv--) {
      if (up[lv][x] !== up[lv][y]) {
        x = up[lv][x];
        y = up[lv][y];
      }
    }
    return up[0][x];
  };
  const dearest = (x, top) => {
    let result = 0;
    for (let lv = LOG - 1; lv >= 0; lv--) {
      if (depth[x] - (1 << lv) >= depth[top]) {
        result = Math.max(result, best[lv][x]);
        x = up[lv][x];
      }
    }
    return result;
  };
  const out = [];
  let at = 0;
  for (let j = 0; j < q; j++) {
    const marked = a.slice(at, at + k[j]).sort((x, y) => tin[x] - tin[y]);
    const extra = new Set(marked);
    for (let i = 0; i + 1 < marked.length; i++) extra.add(lca(marked[i], marked[i + 1]));
    const nodes = [...extra].sort((x, y) => tin[x] - tin[y]);
    const index = new Map(nodes.map((x, i) => [x, i]));
    const hamlet = nodes.length;
    const edges = [];
    for (let i = at; i < at + k[j]; i++) edges.push([c[i], index.get(a[i]), hamlet]);
    at += k[j];
    let total = base;
    const chain = [];
    for (const x of nodes) {
      while (chain.length && tin[x] >= tin[chain[chain.length - 1]] + size[chain[chain.length - 1]]) chain.pop();
      if (chain.length) {
        const above = chain[chain.length - 1], weight = dearest(x, above);
        total -= weight;
        edges.push([weight, index.get(x), index.get(above)]);
      }
      chain.push(x);
    }
    const dsu = [...Array(hamlet + 1).keys()];
    edges.sort((p, r) => p[0] - r[0]);
    for (let [weight, x, y] of edges) {
      while (dsu[x] !== x) x = dsu[x] = dsu[dsu[x]];
      while (dsu[y] !== y) y = dsu[y] = dsu[dsu[y]];
      if (x !== y) {
        dsu[x] = y;
        total += weight;
      }
    }
    out.push(total);
  }
  return out;
}

const [n, q] = data;
const u = [], v = [], w = [], k = [], a = [], c = [];
let at = 2;
for (let i = 0; i < n - 1; i++, at += 3) {
  u.push(data[at]);
  v.push(data[at + 1]);
  w.push(data[at + 2]);
}
for (let j = 0; j < q; j++) {
  k.push(data[at++]);
  for (let i = 0; i < k[j]; i++, at += 2) {
    a.push(data[at]);
    c.push(data[at + 1]);
  }
}
console.log(joinCosts(n, q, u, v, w, k, a, c).join("\n"));
