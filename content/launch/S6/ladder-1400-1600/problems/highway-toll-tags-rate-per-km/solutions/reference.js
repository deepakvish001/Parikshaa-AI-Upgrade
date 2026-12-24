const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, item) {
  let i = h.length;
  h.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p][0] <= item[0]) break;
    h[i] = h[p];
    i = p;
  }
  h[i] = item;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}
// roads[i] is [u, v, len].
function cheapestTrip(n, rate, price, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, length] of roads) {
    near[u].push([v, length]);
    near[v].push([u, length]);
  }
  const seen = new Int32Array(n + 1);
  const heap = [[0, 1, 10]];
  while (heap.length > 0) {
    const [cost, u, k] = pop(heap);
    if ((seen[u] >> k) & 1) continue;
    seen[u] |= 1 << k;
    if (u === n) return cost;
    const r = rate[u - 1];
    if (r && !((seen[u] >> r) & 1)) push(heap, [cost + price[u - 1], u, r]);
    for (const [v, length] of near[u])
      if (!((seen[v] >> k) & 1)) push(heap, [cost + length * k, v, k]);
  }
  return -1;
}

const n = data[0];
const m = data[1];
const rate = [];
const price = [];
for (let i = 0; i < n; i++) {
  rate.push(data[2 + 2 * i]);
  price.push(data[3 + 2 * i]);
}
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 2 * n + 3 * i, 5 + 2 * n + 3 * i));
console.log(cheapestTrip(n, rate, price, roads));
