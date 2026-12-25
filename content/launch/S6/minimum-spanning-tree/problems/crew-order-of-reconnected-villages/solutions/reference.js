const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function smaller(a, b) {
  return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
}

function push(h, item) {
  let i = h.length;
  h.push(item);
  while (i > 0 && smaller(item, h[(i - 1) >> 1])) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = item;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let k = 2 * i + 1;
    if (k + 1 < h.length && smaller(h[k + 1], h[k])) k++;
    if (!smaller(h[k], last)) break;
    h[i] = h[k];
    i = k;
  }
  h[i] = last;
  return top;
}

// Each road is [u, v, c]. Return [total cost, villages in the order reached].
function crewOrder(n, s, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, c] of roads) {
    near[u].push([c, v]);
    near[v].push([c, u]);
  }
  const reached = new Array(n + 1).fill(false);
  const heap = [[0, s]];
  const order = [];
  let total = 0;
  while (heap.length > 0) {
    const [c, v] = pop(heap);
    if (reached[v]) continue;
    reached[v] = true;
    order.push(v);
    total += c;
    for (const p of near[v]) if (!reached[p[1]]) push(heap, p);
  }
  return [total, order];
}

const [n, m, s] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
const [total, order] = crewOrder(n, s, roads);
console.log(order.length + " " + total);
console.log(order.join(" "));
