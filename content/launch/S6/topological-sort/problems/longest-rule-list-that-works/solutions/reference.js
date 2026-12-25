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
function orderFor(n, rules, k) {
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (let i = 0; i < k; i++) { after[rules[i][0]].push(rules[i][1]); waiting[rules[i][1]]++; }
  const ready = [], order = [];
  for (let x = 1; x <= n; x++) if (waiting[x] === 0) heapPush(ready, x);
  while (ready.length) {
    const spot = heapPop(ready);
    order.push(spot);
    for (const v of after[spot]) if (--waiting[v] === 0) heapPush(ready, v);
  }
  return order;
}
// rules holds [u, v] in list order. Return [k, order].
function longestPrefix(n, rules) {
  let low = 0, high = rules.length;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (orderFor(n, rules, mid).length === n) low = mid;
    else high = mid - 1;
  }
  return [low, orderFor(n, rules, low)];
}

const n = data[0], m = data[1];
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
const [k, order] = longestPrefix(n, rules);
console.log(String(k));
console.log(order.join(" "));
