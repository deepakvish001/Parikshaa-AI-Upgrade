const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables[i] = [u, v, w], asks[i] = [a, c]. Return one level or -1 for each ask.
function firstLevels(b, cables, asks) {
  const n = b.length;
  const root = new Int32Array(2 * n).map((_, i) => i);
  const parent = new Int32Array(2 * n).fill(-1);
  const level = new Int32Array(2 * n);
  const total = new Float64Array(2 * n);
  b.forEach((x, i) => (total[i] = x));
  const find = (x) => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  let size = n;
  for (const [u, v, w] of cables.slice().sort((p, r) => p[2] - r[2])) {
    const x = find(u - 1);
    const y = find(v - 1);
    if (x === y) continue;
    const node = size++;
    level[node] = w;
    total[node] = total[x] + total[y];
    root[x] = root[y] = node;
    parent[x] = parent[y] = node;
  }
  const best = new Int32Array(size).fill(-1);
  const depth = new Int32Array(size);
  const top = new Int32Array(size);
  const up = [];
  for (let j = 0; j < 16; j++) up.push(new Int32Array(size));
  for (let node = size - 1; node >= 0; node--) {
    const above = parent[node];
    if (above < 0) top[node] = node;
    else {
      top[node] = top[above];
      depth[node] = depth[above] + 1;
      best[node] = best[above];
    }
    if (total[node] >= 0 && (above < 0 || level[above] > level[node])) best[node] = level[node];
    up[0][node] = above < 0 ? node : above;
    for (let j = 1; j < 16; j++) up[j][node] = up[j - 1][up[j - 1][node]];
  }
  return asks.map(([a, c]) => {
    let x = a - 1;
    let y = c - 1;
    if (top[x] !== top[y]) return -1;
    if (depth[x] < depth[y]) [x, y] = [y, x];
    for (let j = 15; j >= 0; j--) if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
    if (x !== y) {
      for (let j = 15; j >= 0; j--)
        if (up[j][x] !== up[j][y]) {
          x = up[j][x];
          y = up[j][y];
        }
      x = parent[x];
    }
    return best[x];
  });
}

const [n, m, q] = data;
const b = data.slice(3, 3 + n);
let at = 3 + n;
const cables = [];
for (let i = 0; i < m; i++, at += 3) cables.push([data[at], data[at + 1], data[at + 2]]);
const asks = [];
for (let i = 0; i < q; i++, at += 2) asks.push([data[at], data[at + 1]]);
console.log(firstLevels(b, cables, asks).join("\n"));
