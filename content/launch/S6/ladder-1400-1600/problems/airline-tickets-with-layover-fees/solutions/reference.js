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
// flights[i] is [u, v, price]. Returns the answer for airports 1..n.
function cheapestFares(n, fee, flights) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, p] of flights) out[u].push([v, p]);
  const best = new Array(n + 1).fill(-1);
  const heap = [[0, 1]];
  while (heap.length > 0) {
    const [cost, u] = pop(heap);
    if (best[u] >= 0) continue;
    best[u] = cost;
    const extra = u !== 1 ? fee[u - 1] : 0;
    for (const [v, p] of out[u]) if (best[v] < 0) push(heap, [cost + extra + p, v]);
  }
  return best.slice(1);
}

const n = data[0];
const m = data[1];
const flights = [];
for (let i = 0; i < m; i++) flights.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(cheapestFares(n, data.slice(2, 2 + n), flights).join(" "));
