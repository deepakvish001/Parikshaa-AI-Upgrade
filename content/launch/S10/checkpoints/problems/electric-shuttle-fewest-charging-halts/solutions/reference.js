const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and length[i] describe the road above stop i, for i = 2..n.
function chargeCounts(n, r, parent, length, queries) {
  const LV = 15;
  const depth = new Int32Array(n + 1);
  const dist = new Float64Array(n + 1);
  const up = [], jump = [];
  for (let j = 0; j < LV; j++) {
    up.push(new Int32Array(n + 1).fill(1));
    jump.push(new Int32Array(n + 1).fill(1));
  }
  for (let i = 2; i <= n; i++) {
    depth[i] = depth[parent[i]] + 1;
    dist[i] = dist[parent[i]] + length[i];
    up[0][i] = parent[i];
  }
  for (let j = 1; j < LV; j++)
    for (let i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
  for (let v = 2; v <= n; v++) {
    let u = v;
    for (let j = LV - 1; j >= 0; j--)
      if (dist[v] - dist[up[j][u]] <= r) u = up[j][u];
    jump[0][v] = u;
  }
  for (let j = 1; j < LV; j++)
    for (let i = 1; i <= n; i++) jump[j][i] = jump[j - 1][jump[j - 1][i]];
  return queries.map(([a, b]) => {
    let x = a, y = b;
    if (depth[x] < depth[y]) [x, y] = [y, x];
    for (let j = LV - 1; j >= 0; j--)
      if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
    for (let j = LV - 1; j >= 0; j--)
      if (up[j][x] !== up[j][y]) {
        x = up[j][x];
        y = up[j][y];
      }
    const low = dist[x === y ? x : up[0][x]];
    let drives = 0;
    const ends = [a, b];
    for (let k = 0; k < 2; k++)
      for (let j = LV - 1; j >= 0; j--)
        if (dist[jump[j][ends[k]]] > low) {
          ends[k] = jump[j][ends[k]];
          drives += 1 << j;
        }
    const rest = dist[ends[0]] + dist[ends[1]] - 2 * low;
    if (rest > 0) drives += rest <= r ? 1 : 2;
    return Math.max(0, drives - 1);
  });
}

let at = 0;
const n = data[at++], q = data[at++], r = data[at++];
const parent = new Array(n + 1).fill(0), length = new Array(n + 1).fill(0);
for (let i = 2; i <= n; i++) {
  parent[i] = data[at++];
  length[i] = data[at++];
}
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[at++], data[at++]]);
console.log(chargeCounts(n, r, parent, length, queries).join("\n"));
