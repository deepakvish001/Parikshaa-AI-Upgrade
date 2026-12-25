const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rating[i] belongs to the line above pole i. Each request is [u, v, w]. Return one pole per request.
function stopPole(n, parent, rating, requests) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const up = [new Int32Array(n + 1)];
  const low = [new Int32Array(n + 1)];
  const depth = new Int32Array(n + 1);
  up[0][1] = 1;
  low[0][1] = 1e9;
  for (let i = 2; i <= n; i++) {
    up[0][i] = parent[i];
    low[0][i] = rating[i];
    depth[i] = depth[parent[i]] + 1;
  }
  for (let k = 1; k < levels; k++) {
    up.push(new Int32Array(n + 1));
    low.push(new Int32Array(n + 1));
    for (let i = 1; i <= n; i++) {
      up[k][i] = up[k - 1][up[k - 1][i]];
      low[k][i] = Math.min(low[k - 1][i], low[k - 1][up[k - 1][i]]);
    }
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
  const weakest = (x, steps) => {
    let best = 1e9;
    for (let k = 0; k < levels; k++)
      if ((steps >> k) & 1) {
        best = Math.min(best, low[k][x]);
        x = up[k][x];
      }
    return best;
  };
  return requests.map(([u, v, w]) => {
    const top = meet(u, v);
    let x = u;
    for (let k = levels - 1; k >= 0; k--)
      if (depth[x] - (1 << k) >= depth[top] && low[k][x] >= w) x = up[k][x];
    if (x !== top) return x;
    let need = depth[v] - depth[top];
    if (weakest(v, need) >= w) return v;
    let y = v;
    for (let k = levels - 1; k >= 0; k--)
      if (1 << k < need && weakest(up[k][y], need - (1 << k)) < w) {
        y = up[k][y];
        need -= 1 << k;
      }
    return parent[y];
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const rating = [0, 0, ...data.slice(n + 1, 2 * n)];
let at = Math.max(2, 2 * n);
const requests = [];
for (let t = 0; t < q; t++, at += 3) requests.push([data[at], data[at + 1], data[at + 2]]);
console.log(stopPole(n, parent, rating, requests).join("\n"));
