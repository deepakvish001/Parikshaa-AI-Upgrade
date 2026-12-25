const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// colour[i] is the colour of bead i + 1; wires holds pairs [u, v]. Return [looks, alone].
function hookDesigns(n, colour, wires) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of wires) {
    near[u].push(v);
    near[v].push(u);
  }
  const degree = near.map((x) => x.length);
  let layer = [];
  for (let v = 1; v <= n; v++) if (degree[v] <= 1) layer.push(v);
  let left = n;
  while (left > 2) {
    left -= layer.length;
    const inner = [];
    for (const v of layer) for (const w of near[v]) if (--degree[w] === 1) inner.push(w);
    layer = inner;
  }
  let root = layer[0];
  if (layer.length === 2) {
    const [a, b] = layer;
    root = 0;
    near[a][near[a].indexOf(b)] = 0;
    near[b][near[b].indexOf(a)] = 0;
    near[0] = [a, b];
  }
  const parent = new Array(n + 1).fill(-1);
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const w of near[v])
      if (w !== parent[v]) {
        parent[w] = v;
        order.push(w);
      }
  }
  const codes = new Map();
  const below = Array.from({ length: n + 1 }, () => []);
  const part = new Array(n + 1).fill(0);
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    below[v].sort((x, y) => x - y);
    const key = (v ? colour[v - 1] : 0) + ":" + below[v].join(",");
    if (!codes.has(key)) codes.set(key, codes.size);
    part[v] = codes.get(key);
    if (v !== root) below[parent[v]].push(part[v]);
  }
  const places = new Map();
  const look = new Array(n + 1).fill(0);
  for (let i = 1; i < order.length; i++) {
    const v = order[i];
    const key = look[parent[v]] + ":" + part[v];
    if (!places.has(key)) places.set(key, places.size + 1);
    look[v] = places.get(key);
  }
  const times = new Array(places.size + 1).fill(0);
  for (let v = 1; v <= n; v++) times[look[v]]++;
  return [times.filter((x) => x > 0).length, times.filter((x) => x === 1).length];
}

const n = data[0];
const colour = data.slice(1, n + 1);
const wires = [];
for (let i = n + 1; i + 1 < data.length; i += 2) wires.push([data[i], data[i + 1]]);
console.log(hookDesigns(n, colour, wires).join(" "));
