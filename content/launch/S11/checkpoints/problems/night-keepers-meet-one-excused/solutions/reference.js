const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges: [u, v]; posts[0] is keeper 1's spot; queries: [l, r]. Return one time for each meeting.
function meetingTimes(n, edges, posts, queries) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const depth = new Int32Array(n + 1), tin = new Int32Array(n + 1), up = new Int32Array(n + 1);
  const order = [], stack = [1];
  while (stack.length) {
    const x = stack.pop();
    tin[x] = order.length;
    order.push(depth[x]);
    for (const y of near[x]) {
      if (y !== up[x]) {
        up[y] = x;
        depth[y] = depth[x] + 1;
        stack.push(y);
      }
    }
  }
  const low = [order];
  for (let k = 1; 2 * k <= n; k *= 2) {
    const prev = low[low.length - 1];
    const row = [];
    for (let i = 0; i + k < prev.length; i++) row.push(Math.min(prev[i], prev[i + k]));
    low.push(row);
  }
  const m = posts.length;
  const at = posts.map((s) => tin[s]), deep = posts.map((s) => depth[s]);
  const dist = (i, j) => {
    let a = at[i], b = at[j];
    if (a === b) return 0;
    if (a > b) [a, b] = [b, a];
    const h = 31 - Math.clz32(b - a);
    return deep[i] + deep[j] - 2 * Math.min(low[h][a + 1], low[h][b - (1 << h) + 1]) + 2;
  };
  const join = (x, y) => {
    if (x === null) return y;
    if (y === null) return x;
    let best = x[0] >= y[0] ? x : y;
    for (let s = 1; s <= 2; s++) {
      for (let u = 1; u <= 2; u++) {
        const d = dist(x[s], y[u]);
        if (d > best[0]) best = [d, x[s], y[u]];
      }
    }
    return best;
  };
  const table = [posts.map((_, i) => [0, i, i])];
  for (let k = 1; 2 * k <= m; k *= 2) {
    const prev = table[table.length - 1];
    const row = [];
    for (let i = 0; i + 2 * k <= m; i++) row.push(join(prev[i], prev[i + k]));
    table.push(row);
  }
  const block = (l, r) => {
    if (l > r) return null;
    const h = 31 - Math.clz32(r - l + 1);
    return join(table[h][l], table[h][r - (1 << h) + 1]);
  };
  const out = [];
  for (const [a, b] of queries) {
    const l = a - 1, r = b - 1;
    let time = 0;
    if (l < r) {
      const far = block(l, r);
      const first = join(block(l, far[1] - 1), block(far[1] + 1, r));
      const second = join(block(l, far[2] - 1), block(far[2] + 1, r));
      time = (Math.min(first[0], second[0]) + 1) >> 1;
    }
    out.push(time);
  }
  return out;
}

let pos = 0;
const next = () => data[pos++];
const n = next(), m = next(), q = next();
const edges = [];
for (let k = 0; k < n - 1; k++) edges.push([next(), next()]);
const posts = [];
for (let i = 0; i < m; i++) posts.push(next());
const queries = [];
for (let k = 0; k < q; k++) queries.push([next(), next()]);
console.log(meetingTimes(n, edges, posts, queries).join("\n"));
