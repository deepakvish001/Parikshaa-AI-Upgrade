const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges[i] = [u, v]; gangs[i] is the list of cells of gang i.
function clashingPairs(n, edges, gangs) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) { near[u].push(v); near[v].push(u); }
  const up = new Int32Array(n + 1), depth = new Int32Array(n + 1), head = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1), visit = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of near[u]) if (v !== up[u]) { up[v] = u; depth[v] = depth[u] + 1; order.push(v); }
  }
  for (let i = n - 1; i > 0; i--) {
    const u = order[i], p = up[u];
    size[p] += size[u];
    if (!heavy[p] || size[u] > size[heavy[p]]) heavy[p] = u;
  }
  const todo = [1];
  head[1] = 1;
  let clock = 0;
  while (todo.length) {
    const u = todo.pop();
    visit[u] = clock++;
    for (const v of near[u]) if (v !== up[u] && v !== heavy[u]) { head[v] = v; todo.push(v); }
    if (heavy[u]) { head[heavy[u]] = head[u]; todo.push(heavy[u]); }
  }
  const meet = (a, b) => {
    while (head[a] !== head[b]) {
      if (depth[head[a]] < depth[head[b]]) [a, b] = [b, a];
      a = up[head[a]];
    }
    return depth[a] < depth[b] ? a : b;
  };
  const cover = new Int32Array(n + 1), tops = new Int32Array(n + 1), heads = [];
  for (const gang of gangs) {
    const cells = gang.slice().sort((a, b) => visit[a] - visit[b]);
    let top = cells[0];
    cover[cells[0]]++;
    for (let i = 1; i < cells.length; i++) {
      const c = meet(cells[i - 1], cells[i]);
      cover[cells[i]]++;
      cover[c]--;
      if (depth[c] < depth[top]) top = c;
    }
    cover[up[top]]--;
    tops[top]++;
    heads.push(top);
  }
  for (let i = n - 1; i > 0; i--) cover[up[order[i]]] += cover[order[i]];
  let total = 0;
  for (const top of heads) total += cover[top] - 1;
  for (const t of tops) total -= (t * (t - 1)) / 2;
  return total;
}

const n = data[0], m = data[1];
const edges = [];
for (let i = 0; i < n - 1; i++) edges.push([data[2 + 2 * i], data[3 + 2 * i]]);
let at = 2 * n;
const gangs = [];
for (let g = 0; g < m; g++) {
  gangs.push(data.slice(at + 1, at + 1 + data[at]));
  at += 1 + data[at];
}
console.log(String(clashingPairs(n, edges, gangs)));
