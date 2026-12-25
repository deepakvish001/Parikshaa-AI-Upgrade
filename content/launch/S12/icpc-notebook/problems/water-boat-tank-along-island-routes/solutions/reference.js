const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const clampTo = (x, lo, hi) => (x < lo ? lo : x > hi ? hi : x);
const joinSteps = (f, g) => [f[0] + g[0], clampTo(f[1] + g[0], g[1], g[2]), clampTo(f[2] + g[0], g[1], g[2])];

// d[0] is island 1. An operation is [1, u, v, w] or [2, i, x].
function tankLevels(n, C, d, routes, ops) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of routes) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const heavy = new Int32Array(n + 1);
  const weight = new Int32Array(n + 1).fill(1);
  const head = new Int32Array(n + 1);
  const place = new Int32Array(n + 1);
  const order = [1];
  for (let k = 0; k < order.length; k++) {
    const x = order[k];
    for (const y of near[x])
      if (y !== parent[x]) {
        parent[y] = x;
        depth[y] = depth[x] + 1;
        order.push(y);
      }
  }
  for (let k = n - 1; k > 0; k--) {
    const x = order[k];
    const p = parent[x];
    weight[p] += weight[x];
    if (!heavy[p] || weight[x] > weight[heavy[p]]) heavy[p] = x;
  }
  let now = 0;
  for (const x of order) {
    if (head[x]) continue;
    for (let y = x; y; y = heavy[y]) {
      head[y] = x;
      place[y] = now++;
    }
  }
  let size = 1;
  while (size < n) size *= 2;
  const up = Array.from({ length: 2 * size }, () => [0, 0, C]);
  const down = up.slice();
  const change = (i, x) => {
    let k = size + place[i];
    up[k] = down[k] = [x, 0, C];
    for (k >>= 1; k; k >>= 1) {
      down[k] = joinSteps(down[2 * k], down[2 * k + 1]);
      up[k] = joinSteps(up[2 * k + 1], up[2 * k]);
    }
  };
  const pieces = (left, right) => {
    const first = [];
    const last = [];
    for (left += size, right += size + 1; left < right; left >>= 1, right >>= 1) {
      if (left & 1) first.push(left++);
      if (right & 1) last.push(--right);
    }
    return first.concat(last.reverse());
  };
  for (let i = 1; i <= n; i++) change(i, d[i - 1]);
  const answers = [];
  for (const op of ops) {
    if (op[0] === 2) {
      change(op[1], op[2]);
      continue;
    }
    let [, u, v, w] = op;
    const rise = [];
    const fall = [];
    while (head[u] !== head[v]) {
      if (depth[head[u]] >= depth[head[v]]) {
        rise.push([place[head[u]], place[u]]);
        u = parent[head[u]];
      } else {
        fall.push([place[head[v]], place[v]]);
        v = parent[head[v]];
      }
    }
    if (depth[u] >= depth[v]) rise.push([place[v], place[u]]);
    else fall.push([place[u], place[v]]);
    for (const [left, right] of rise)
      for (const k of pieces(left, right).reverse()) w = clampTo(w + up[k][0], up[k][1], up[k][2]);
    for (let i = fall.length - 1; i >= 0; i--)
      for (const k of pieces(fall[i][0], fall[i][1])) w = clampTo(w + down[k][0], down[k][1], down[k][2]);
    answers.push(w);
  }
  return answers;
}

const [n, q, C] = data;
const d = data.slice(3, 3 + n);
let at = 3 + n;
const routes = [];
for (let i = 0; i + 1 < n; i++, at += 2) routes.push([data[at], data[at + 1]]);
const ops = [];
for (let t = 0; t < q; t++) {
  const length = data[at] === 1 ? 4 : 3;
  ops.push(data.slice(at, at + length));
  at += length;
}
console.log(tankLevels(n, C, d, routes, ops).join("\n"));
