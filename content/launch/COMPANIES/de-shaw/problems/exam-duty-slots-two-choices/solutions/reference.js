const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// Teacher i may take slot a[i] for free or b[i] for w[i]. Return the smallest total, or -1.
function cheapestDuty(m, a, b, w) {
  const n = a.length;
  const near = Array.from({ length: m + 1 }, () => []);
  for (let i = 0; i < n; i++) {
    near[a[i]].push(i);
    if (b[i] !== a[i]) near[b[i]].push(i);
  }
  const pay = (i, slot) => (slot === b[i] && a[i] !== b[i] ? w[i] : 0);
  const seen = new Uint8Array(m + 1);
  const used = new Uint8Array(n);
  const cost = new Array(m + 1).fill(0);
  let total = 0;
  for (let first = 1; first <= m; first++) {
    if (seen[first]) continue;
    seen[first] = 1;
    const order = [first];
    const tree = [];
    let extra = -1;
    let start = 0;
    for (let at = 0; at < order.length; at++) {
      const slot = order[at];
      for (const i of near[slot]) {
        if (used[i]) continue;
        used[i] = 1;
        const other = a[i] + b[i] - slot;
        if (!seen[other]) {
          seen[other] = 1;
          order.push(other);
          tree.push([slot, other, i]);
          start += pay(i, other);
        } else if (extra < 0) extra = i;
        else return -1;
      }
    }
    cost[first] = start;
    for (const [up, down, i] of tree) cost[down] = cost[up] - pay(i, down) + pay(i, up);
    if (extra < 0) {
      let best = cost[first];
      for (const s of order) best = Math.min(best, cost[s]);
      total += best;
    } else {
      const x = a[extra], y = b[extra];
      total += Math.min(cost[x] + pay(extra, x), cost[y] + pay(extra, y));
    }
  }
  return total;
}
const n = data[0], m = data[1];
const a = [], b = [], w = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 3 * i]);
  b.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(cheapestDuty(m, a, b, w));
