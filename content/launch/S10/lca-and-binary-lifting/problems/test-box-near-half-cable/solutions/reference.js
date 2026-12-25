const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and length[i] describe the cable above pole i. Return one pole per query [u, v].
function testPoles(n, parent, length, queries) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const up = [new Int32Array(n + 1)];
  const depth = new Int32Array(n + 1);
  const dist = new Float64Array(n + 1);
  up[0][1] = 1;
  for (let i = 2; i <= n; i++) {
    up[0][i] = parent[i];
    depth[i] = depth[parent[i]] + 1;
    dist[i] = dist[parent[i]] + length[i];
  }
  for (let k = 1; k < levels; k++) {
    up.push(new Int32Array(n + 1));
    for (let i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
  }
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    const d = depth[a] - depth[b];
    for (let k = 0; k < levels; k++) if ((d >> k) & 1) a = up[k][a];
    if (a === b) return a;
    for (let k = levels - 1; k >= 0; k--)
      if (up[k][a] !== up[k][b]) {
        a = up[k][a];
        b = up[k][b];
      }
    return up[0][a];
  };
  return queries.map(([u, v]) => {
    const top = meet(u, v);
    const total = dist[u] + dist[v] - 2 * dist[top];
    const fromU = 2 * (dist[u] - dist[top]) >= total;
    const start = fromU ? u : v;
    let x = start;
    for (let k = levels - 1; k >= 0; k--) {
      const y = up[k][x];
      if (2 * (dist[start] - dist[y]) <= total) x = y;
    }
    const above = up[0][x];
    const here = total - 2 * (dist[start] - dist[x]);
    const nextGap = 2 * (dist[start] - dist[above]) - total;
    if (above !== x && (nextGap < here || (nextGap === here && !fromU))) x = above;
    return x;
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const length = [0, 0, ...data.slice(n + 1, 2 * n)];
let at = Math.max(2, 2 * n);
const queries = [];
for (let t = 0; t < q; t++, at += 2) queries.push([data[at], data[at + 1]]);
console.log(testPoles(n, parent, length, queries).join("\n"));
