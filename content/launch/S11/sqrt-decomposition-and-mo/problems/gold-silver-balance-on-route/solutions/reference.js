const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const M = 65536;

// Room i has parent[i], year[i] and metal[i - 1]; parent[0] = parent[1] = 0.
function balancedYears(parent, year, metal, routes) {
  const n = year.length - 1, q = routes.length;
  const child = new Int32Array(n + 1), next = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) {
    next[i] = child[parent[i]];
    child[parent[i]] = i;
  }
  const first = new Int32Array(n + 1), last = new Int32Array(n + 1);
  const tour = [], order = [], todo = [1];
  while (todo.length) {
    const x = todo.pop();
    if (x < 0) {
      last[-x] = tour.length;
      tour.push(-x);
      continue;
    }
    first[x] = tour.length;
    tour.push(x);
    order.push(x);
    todo.push(-x);
    for (let c = child[x]; c !== 0; c = next[c]) todo.push(c);
  }
  const size = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  const head = new Int32Array(n + 1).fill(1), depth = new Int32Array(n + 1);
  for (let i = n - 1; i > 0; i--) {
    const x = order[i], p = parent[x];
    size[p] += size[x];
    if (!heavy[p] || size[x] > size[heavy[p]]) heavy[p] = x;
  }
  for (let i = 1; i < n; i++) {
    const x = order[i], p = parent[x];
    depth[x] = depth[p] + 1;
    head[x] = heavy[p] === x ? head[p] : x;
  }
  const width = Math.floor((2 * n) / (Math.floor(Math.sqrt(q)) + 1)) + 1;
  const asks = routes.map(([u0, v0], id) => {
    let u = u0, v = v0, a = u0, b = v0;
    while (head[a] !== head[b]) {
      if (depth[head[a]] < depth[head[b]]) [a, b] = [b, a];
      a = parent[head[a]];
    }
    const meet = depth[a] < depth[b] ? a : b;
    if (first[u] > first[v]) [u, v] = [v, u];
    return meet === u ? [first[u], first[v], 0, id] : [last[u], first[v], meet, id];
  });
  asks.sort((x, y) => {
    const bx = Math.floor(x[0] / width), by = Math.floor(y[0] / width);
    if (bx !== by) return bx - by;
    return bx % 2 ? y[1] - x[1] : x[1] - y[1];
  });
  const step = new Int32Array(n + 1), state = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) step[i] = (metal[i - 1] === "G" ? M : -M) + 1;
  let good = 0;
  const toggle = (x) => {
    const y = year[x], old = state[y], now = old + step[x];
    step[x] = -step[x];
    state[y] = now;
    if (old > 0 && old < M) good--;
    if (now > 0 && now < M) good++;
  };
  const out = new Array(q);
  let left = 0, right = -1;
  for (const [l, r, extra, id] of asks) {
    while (left > l) toggle(tour[--left]);
    while (right < r) toggle(tour[++right]);
    while (left < l) toggle(tour[left++]);
    while (right > r) toggle(tour[right--]);
    if (extra) toggle(extra);
    out[id] = good;
    if (extra) toggle(extra);
  }
  return out;
}

const n = +data[0], q = +data[1];
let at = 2;
const year = [0];
for (let i = 1; i <= n; i++) year.push(+data[at++]);
const metal = data[at++];
const parent = [0, 0];
for (let i = 2; i <= n; i++) parent.push(+data[at++]);
const routes = [];
for (let i = 0; i < q; i++, at += 2) routes.push([+data[at], +data[at + 1]]);
console.log(balancedYears(parent, year, metal, routes).join("\n"));
