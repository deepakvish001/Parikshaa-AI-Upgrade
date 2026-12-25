const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] = [u, v]. Return [number of kinds, size of the largest kind].
function kindsOfVillages(n, roads) {
  const near = Array.from({ length: n + 2 }, () => []);
  for (const [u, v] of roads) {
    near[u].push(v);
    near[v].push(u);
  }
  const degree = near.map((x) => x.length);
  let layer = [];
  for (let a = 1; a <= n; a++) if (degree[a] <= 1) layer.push(a);
  let left = n;
  while (left > 2) {
    left -= layer.length;
    const after = [];
    for (const a of layer) for (const b of near[a]) if (--degree[b] === 1) after.push(b);
    layer = after;
  }
  let root = layer[0];
  if (layer.length === 2) {
    const [a, b] = layer;
    root = n + 1;
    near[a][near[a].indexOf(b)] = root;
    near[b][near[b].indexOf(a)] = root;
    near[root] = [a, b];
  }
  const parent = new Int32Array(n + 2);
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    const a = order[i];
    for (const b of near[a])
      if (b !== parent[a]) {
        parent[b] = a;
        order.push(b);
      }
  }
  const shapes = new Map();
  const code = new Int32Array(n + 2);
  const kids = Array.from({ length: n + 2 }, () => []);
  for (let i = order.length - 1; i >= 0; i--) {
    const a = order[i];
    kids[a].sort((x, y) => x - y);
    const key = kids[a].join(",");
    if (!shapes.has(key)) shapes.set(key, shapes.size);
    code[a] = shapes.get(key);
    kids[parent[a]].push(code[a]);
  }
  const kinds = new Map();
  const kind = new Int32Array(n + 2);
  const many = new Int32Array(n + 3);
  for (let i = 1; i < order.length; i++) {
    const a = order[i];
    const key = kind[parent[a]] * 1000000 + code[a];
    if (!kinds.has(key)) kinds.set(key, kinds.size + 1);
    kind[a] = kinds.get(key);
    if (a <= n) many[kind[a]]++;
  }
  if (root <= n) many[0] = 1;
  let total = 0, largest = 0;
  for (const c of many)
    if (c) {
      total++;
      largest = Math.max(largest, c);
    }
  return [total, largest];
}

const n = data[0];
const roads = [];
for (let i = 1; i < 2 * n - 1; i += 2) roads.push([data[i], data[i + 1]]);
console.log(kindsOfVillages(n, roads).join(" "));
