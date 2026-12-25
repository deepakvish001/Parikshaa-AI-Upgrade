const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countNewTunnels(n, a, b) {
  const parent = new Int32Array(n + 1);
  const degree = new Int32Array(n + 1);
  for (let v = 0; v <= n; v++) parent[v] = v;
  const root = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  for (let i = 0; i < a.length; i++) {
    degree[a[i]]++;
    degree[b[i]]++;
    const x = root(a[i]);
    const y = root(b[i]);
    if (x !== y) parent[x] = y;
  }
  const groups = new Map();
  let odd = 0;
  let busy = 0;
  for (let v = 1; v <= n; v++) {
    if (degree[v] === 0) continue;
    const r = root(v);
    if (!groups.has(r)) groups.set(r, [0, 0]);
    groups.get(r)[degree[v] % 2]++;
    odd += degree[v] % 2;
    busy++;
  }
  const pairs = (x) => (x * (x - 1)) / 2;
  const every = pairs(n);
  const idle = n - busy;
  if (groups.size === 0) return every;
  if (groups.size > 2 || odd > 4) return 0;
  if (groups.size === 1) {
    const touching = every - pairs(idle);
    if (odd === 0) return touching;
    if (odd === 2) return touching - (pairs(n - odd) - pairs(idle));
    return pairs(odd);
  }
  const [g, h] = [...groups.values()];
  const all = (g[0] + g[1]) * (h[0] + h[1]);
  if (odd === 0) return all;
  if (odd === 2) return all - g[0] * h[0];
  return g[1] * h[1];
}

const n = data[0];
const a = [];
const b = [];
for (let i = 2; i + 1 < data.length; i += 2) {
  a.push(data[i]);
  b.push(data[i + 1]);
}
console.log(String(countNewTunnels(n, a, b)));
