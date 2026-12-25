const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// model[1..n]. Return the number of twins of satellites 1..n.
function twins(n, model, links) {
  const near = Array.from({ length: n + 2 }, () => []);
  for (const [u, v] of links) {
    near[u].push(v);
    near[v].push(u);
  }
  const degree = near.map((list) => list.length);
  let layer = [];
  for (let x = 1; x <= n; x++) if (degree[x] <= 1) layer.push(x);
  let left = n;
  while (left > 2) {
    left -= layer.length;
    const inner = [];
    for (const x of layer) for (const y of near[x]) if (--degree[y] === 1) inner.push(y);
    layer = inner;
  }
  let root = layer[0];
  const color = model.concat([0]);
  if (layer.length === 2) {
    const [a, b] = layer;
    root = n + 1;
    near[a][near[a].indexOf(b)] = root;
    near[b][near[b].indexOf(a)] = root;
    near[root] = [a, b];
  }
  const parent = new Int32Array(n + 2);
  const order = [root];
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const y of near[x])
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
  }
  const shape = new Int32Array(n + 2);
  const shapes = new Map();
  for (let i = order.length - 1; i >= 0; i--) {
    const x = order[i];
    const kids = [];
    for (const y of near[x]) if (y !== parent[x]) kids.push(shape[y]);
    kids.sort((p, q) => p - q);
    const key = color[x] + ":" + kids.join(",");
    if (!shapes.has(key)) shapes.set(key, shapes.size + 1);
    shape[x] = shapes.get(key);
  }
  const group = new Int32Array(n + 2);
  const groups = new Map();
  for (const x of order) {
    const key = group[parent[x]] * 1000003 + shape[x];
    if (!groups.has(key)) groups.set(key, groups.size + 1);
    group[x] = groups.get(key);
  }
  const amount = new Int32Array(groups.size + 1);
  for (let x = 1; x <= n; x++) amount[group[x]]++;
  const answer = [];
  for (let x = 1; x <= n; x++) answer.push(amount[group[x]]);
  return answer;
}

const n = data[0];
const model = [0, ...data.slice(1, n + 1)];
const links = [];
for (let i = 0; i < n - 1; i++) links.push([data[n + 1 + 2 * i], data[n + 2 + 2 * i]]);
console.log(twins(n, model, links).join(" "));
