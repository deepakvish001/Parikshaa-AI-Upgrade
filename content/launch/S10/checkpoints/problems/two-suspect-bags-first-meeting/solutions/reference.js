const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each query is [a, b, t, c, d, u]. Return [w, x, y] for each pair, or null if the bags never meet.
function firstMeetings(n, edges, queries) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [x, y] of edges) {
    near[x].push(y);
    near[y].push(x);
  }
  const depth = new Int32Array(n + 1);
  const up = [new Int32Array(n + 1).fill(1)];
  const order = [1];
  for (const v of order) {
    for (const w of near[v]) {
      if (w === up[0][v]) continue;
      up[0][w] = v;
      depth[w] = depth[v] + 1;
      order.push(w);
    }
  }
  for (let j = 1; j < 16; j++) {
    const last = up[j - 1];
    up.push(last.map((w) => last[w]));
  }
  const rise = (v, k) => {
    for (let j = 0; k; j++, k >>= 1) if (k & 1) v = up[j][v];
    return v;
  };
  const lca = (x, y) => {
    if (depth[x] < depth[y]) [x, y] = [y, x];
    x = rise(x, depth[x] - depth[y]);
    if (x === y) return x;
    for (let j = 15; j >= 0; j--)
      if (up[j][x] !== up[j][y]) {
        x = up[j][x];
        y = up[j][y];
      }
    return up[0][x];
  };
  const dist = (x, y) => depth[x] + depth[y] - 2 * depth[lca(x, y)];
  const step = (x, y, k) => {
    const top = lca(x, y);
    if (k <= depth[x] - depth[top]) return rise(x, k);
    return rise(y, depth[x] + depth[y] - 2 * depth[top] - k);
  };
  const deeper = (x, y) => (depth[x] >= depth[y] ? x : y);
  return queries.map(([a, b, t, c, d, u]) => {
    const ab = lca(a, b);
    let p = deeper(ab, deeper(lca(a, c), lca(b, c)));
    let q = deeper(ab, deeper(lca(a, d), lca(b, d)));
    if (p === q && dist(c, p) + dist(p, d) !== dist(c, d)) return null;
    if (dist(a, p) > dist(a, q)) [p, q] = [q, p];
    const length = dist(p, q);
    const first = t + dist(a, p);
    const second = u + dist(c, p);
    if (dist(c, p) <= dist(c, q)) return first === second ? [2 * first, p, p] : null;
    const off = second - first;
    if (off < 0 || off > 2 * length) return null;
    const x = step(p, q, off >> 1), y = step(p, q, (off + 1) >> 1);
    return [first + second, Math.min(x, y), Math.max(x, y)];
  });
}

const [n, q] = data;
const edges = [];
for (let i = 0; i < n - 1; i++) edges.push([data[2 + 2 * i], data[3 + 2 * i]]);
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(2 * n + 6 * i, 2 * n + 6 * i + 6));
console.log(firstMeetings(n, edges, queries).map((r) => (r === null ? "-1" : r.join(" "))).join("\n"));
