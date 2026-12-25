const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// orders[t] is [l, r, x]; asks[k] is [i, a, b]. Return one answer per ask.
function houseCharges(n, orders, asks) {
  const m = orders.length;
  const events = Array.from({ length: m + 1 }, () => []);
  asks.forEach(([i, a, b], k) => {
    events[b].push([k, i, 1]);
    events[a - 1].push([k, i, -1]);
  });
  const tree = new Array(n + 2).fill(0);
  const out = new Array(asks.length).fill(0);
  for (let t = 1; t <= m; t++) {
    const [left, right, x] = orders[t - 1];
    for (let at = left; at <= n; at += at & -at) tree[at] += x;
    for (let at = right + 1; at <= n; at += at & -at) tree[at] -= x;
    for (const [k, i, sign] of events[t]) {
      let value = 0;
      for (let at = i; at > 0; at -= at & -at) value += tree[at];
      out[k] += sign * value;
    }
  }
  return out;
}

const [n, m, q] = d;
const orders = [];
const asks = [];
for (let k = 0; k < m; k++) orders.push(d.slice(3 + 3 * k, 6 + 3 * k));
for (let k = 0; k < q; k++) asks.push(d.slice(3 + 3 * m + 3 * k, 6 + 3 * m + 3 * k));
console.log(houseCharges(n, orders, asks).join("\n"));
