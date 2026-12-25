const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0] belongs to village 1. Return the smallest total cost, or -1.
function cableCost(n, k, a, x, y) {
  const order = [...Array(n).keys()].map((i) => i + 1).sort((p, q) => a[p - 1] - a[q - 1]);
  const blocked = Array.from({ length: n + 1 }, () => new Set());
  for (let t = 0; t < k; t++) {
    blocked[x[t]].add(y[t]);
    blocked[y[t]].add(x[t]);
  }
  const parent = [...Array(n + 1).keys()];
  const find = (t) => {
    while (parent[t] !== t) t = parent[t] = parent[parent[t]];
    return t;
  };
  let total = 0, left = n - 1;
  const jump = new Int32Array(n);
  while (left > 0) {
    const comp = order.map(find);
    jump[n - 1] = n;
    for (let p = n - 2; p >= 0; p--) jump[p] = comp[p + 1] !== comp[p] ? p + 1 : jump[p + 1];
    const best = new Map();
    for (let p = 0; p < n; p++) {
      const t = order[p], g = comp[p];
      let j = 0;
      while (j < n) {
        if (comp[j] === g) j = jump[j];
        else if (blocked[t].has(order[j])) j++;
        else {
          const cost = a[t - 1] + a[order[j] - 1];
          if (!best.has(g) || cost < best.get(g)[0]) best.set(g, [cost, order[j]]);
          break;
        }
      }
    }
    let joined = false;
    for (const [g, [cost, other]] of best) {
      const r = find(g), s = find(other);
      if (r !== s) {
        parent[r] = s;
        total += cost;
        left--;
        joined = true;
      }
    }
    if (!joined) return -1;
  }
  return total;
}

const [n, k] = data;
const a = data.slice(2, 2 + n);
const x = [], y = [];
for (let i = 0, at = 2 + n; i < k; i++, at += 2) {
  x.push(data[at]);
  y.push(data[at + 1]);
}
console.log(String(cableCost(n, k, a, x, y)));
