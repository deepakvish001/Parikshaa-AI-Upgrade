const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function heapPush(h, x) {
  let i = h.length;
  h.push(x);
  while (i > 0 && h[(i - 1) >> 1] > x) { h[i] = h[(i - 1) >> 1]; i = (i - 1) >> 1; }
  h[i] = x;
}
function heapPop(h) {
  const top = h[0];
  const x = h.pop();
  if (h.length) {
    let i = 0;
    for (;;) {
      let c = 2 * i + 1;
      if (c >= h.length) break;
      if (c + 1 < h.length && h[c + 1] < h[c]) c++;
      if (h[c] >= x) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = x;
  }
  return top;
}
// need[i] is k of chest i + 1; keys holds [u, v]. Return the chests in order.
function openChests(need, keys) {
  const n = need.length;
  const inside = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of keys) inside[u].push(v);
  const left = [0, ...need];
  const ready = [];
  for (let c = 1; c <= n; c++) if (left[c] === 0) heapPush(ready, c);
  const order = [];
  while (ready.length) {
    const chest = heapPop(ready);
    order.push(chest);
    for (const v of inside[chest]) if (--left[v] === 0) heapPush(ready, v);
  }
  return order;
}

const n = data[0], m = data[1];
const need = data.slice(2, 2 + n);
const keys = [];
for (let i = 0; i < m; i++) keys.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
const order = openChests(need, keys);
console.log(String(order.length));
if (order.length) console.log(order.join(" "));
