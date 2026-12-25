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
// rules holds [u, v]: gate u before gate v. Return the order.
function openOrder(n, rules) {
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of rules) { after[u].push(v); waiting[v]++; }
  const ready = [];
  for (let g = 1; g <= n; g++) if (waiting[g] === 0) heapPush(ready, g);
  const order = [];
  while (ready.length) {
    const gate = heapPop(ready);
    order.push(gate);
    for (const v of after[gate]) if (--waiting[v] === 0) heapPush(ready, v);
  }
  return order;
}

const n = data[0], m = data[1];
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(openOrder(n, rules).join(" "));
