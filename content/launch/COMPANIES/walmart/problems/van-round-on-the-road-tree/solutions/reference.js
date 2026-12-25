const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// parent[i], length[i] describe the road of village i (i >= 2). days = [[s, stops]].
function deliveryRoutes(n, parent, length, days) {
  const size = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const freeAt = new Int32Array(n + 1).fill(1);
  const head = new Int32Array(n + 1).fill(1);
  const order = new Int32Array(n + 1);
  const depth = new Array(n + 1).fill(0);
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    size[p] += size[v];
    if (heavy[p] === 0 || size[v] > size[heavy[p]]) heavy[p] = v;
  }
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    depth[v] = depth[p] + length[v];
    head[v] = heavy[p] === v ? head[p] : v;
    order[v] = freeAt[p];
    freeAt[p] += size[v];
    freeAt[v] = order[v] + 1;
  }
  const apart = (a, b) => {
    const total = depth[a] + depth[b];
    while (head[a] !== head[b]) {
      if (order[head[a]] > order[head[b]]) a = parent[head[a]];
      else b = parent[head[b]];
    }
    return total - 2 * Math.min(depth[a], depth[b]);
  };
  return days.map(([s, stops]) => {
    const points = [...stops, s].sort((a, b) => order[a] - order[b]);
    let roundTrip = 0;
    for (let i = 0; i < points.length; i++) roundTrip += apart(points[i ? i - 1 : points.length - 1], points[i]);
    let farthest = 0;
    for (const x of stops) farthest = Math.max(farthest, apart(s, x));
    return roundTrip - farthest;
  });
}
const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const length = [0, 0, ...data.slice(n + 1, 2 * n)];
let at = 2 * n;
const days = [];
for (let j = 0; j < q; j++) {
  const s = data[at];
  const k = data[at + 1];
  days.push([s, data.slice(at + 2, at + 2 + k)]);
  at += 2 + k;
}
console.log(deliveryRoutes(n, parent, length, days).join("\n"));
