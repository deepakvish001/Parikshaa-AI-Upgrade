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
// Return [rounds, order], or [-1, []].
function keeperRounds(n, rules) {
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of rules) { after[u].push(v); waiting[v]++; }
  let ahead = [], behind = [];
  for (let g = 1; g <= n; g++) if (waiting[g] === 0) heapPush(ahead, g);
  const order = [];
  let rounds = 1;
  while (ahead.length || behind.length) {
    if (!ahead.length) { [ahead, behind] = [behind, ahead]; rounds++; }
    const g = heapPop(ahead);
    order.push(g);
    for (const v of after[g]) if (--waiting[v] === 0) heapPush(v > g ? ahead : behind, v);
  }
  return order.length < n ? [-1, []] : [rounds, order];
}

const n = data[0], m = data[1];
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
const [rounds, order] = keeperRounds(n, rules);
console.log(String(rounds));
if (rounds !== -1) console.log(order.join(" "));
