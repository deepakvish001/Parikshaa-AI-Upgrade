const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[v] for v = 1..n. ops holds [1, v, d] or [2, u, v, x].
function foragerLoads(n, c, a, edges, ops) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const par = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const weight = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const head = new Int32Array(n + 1);
  const pos = new Int32Array(n + 1);
  const order = [1];
  for (let k = 0; k < order.length; k++) {
    const v = order[k];
    for (const w of near[v])
      if (w !== par[v]) {
        par[w] = v;
        depth[w] = depth[v] + 1;
        order.push(w);
      }
  }
  for (let k = n - 1; k > 0; k--) {
    const v = order[k];
    const p = par[v];
    weight[p] += weight[v];
    if (!heavy[p] || weight[v] > weight[heavy[p]]) heavy[p] = v;
  }
  let used = 0;
  for (const v of order)
    if (v === 1 || heavy[par[v]] !== v)
      for (let w = v; w; w = heavy[w]) {
        head[w] = v;
        pos[w] = used++;
      }
  let base = 1;
  while (base < n) base *= 2;
  const fwd = new Array(2 * base).fill([0, 0, c]);
  const bwd = new Array(2 * base).fill([0, 0, c]);
  const apply = (s, x) => Math.min(s[2], Math.max(s[1], x + s[0]));
  const then = (f, g) => [f[0] + g[0], apply(g, f[1]), apply(g, f[2])];
  const pull = (i) => {
    fwd[i] = then(fwd[2 * i], fwd[2 * i + 1]);
    bwd[i] = then(bwd[2 * i + 1], bwd[2 * i]);
  };
  for (let v = 1; v <= n; v++) fwd[base + pos[v]] = bwd[base + pos[v]] = [a[v], 0, c];
  for (let i = base - 1; i > 0; i--) pull(i);
  const run = (left, right, x, backward) => {
    const first = [];
    const last = [];
    for (let l = left + base, r = right + base + 1; l < r; l >>= 1, r >>= 1) {
      if (l & 1) first.push(l++);
      if (r & 1) last.push(--r);
    }
    const nodes = backward ? last.concat(first.reverse()) : first.concat(last.reverse());
    const table = backward ? bwd : fwd;
    for (const i of nodes) x = apply(table[i], x);
    return x;
  };
  const answers = [];
  for (const op of ops) {
    if (op[0] === 1) {
      let i = base + pos[op[1]];
      fwd[i] = bwd[i] = [op[2], 0, c];
      while (i > 1) {
        i >>= 1;
        pull(i);
      }
      continue;
    }
    let [, u, v, x] = op;
    const down = [];
    while (head[u] !== head[v]) {
      if (depth[head[u]] >= depth[head[v]]) {
        x = run(pos[head[u]], pos[u], x, true);
        u = par[head[u]];
      } else {
        down.push([pos[head[v]], pos[v]]);
        v = par[head[v]];
      }
    }
    x = pos[u] >= pos[v] ? run(pos[v], pos[u], x, true) : run(pos[u], pos[v], x, false);
    for (let k = down.length - 1; k >= 0; k--) x = run(down[k][0], down[k][1], x, false);
    answers.push(x);
  }
  return answers;
}

const [n, c, q] = data;
const a = [0, ...data.slice(3, 3 + n)];
let at = 3 + n;
const edges = [];
for (let i = 1; i < n; i++, at += 2) edges.push([data[at], data[at + 1]]);
const ops = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 1 ? 3 : 4;
  ops.push(data.slice(at, at + size));
  at += size;
}
const answers = foragerLoads(n, c, a, edges, ops);
if (answers.length) console.log(answers.join("\n"));
