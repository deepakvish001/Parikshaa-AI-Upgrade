const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return how many weights in 1..m one order can have.
function countOrders(n, m, w, lo, hi) {
  let can = new Uint8Array(m + 1);
  can[0] = 1;
  for (let i = 0; i < n; i++) {
    const x = w[i], a = lo[i], b = hi[i];
    if (a * x > m) continue;
    const nxt = can.slice();
    for (let r = 0; r < x && r <= m; r++) {
      let inside = 0;
      for (let j = 0, s = r; s <= m; j++, s += x) {
        if (j >= a) inside += can[s - a * x];
        if (j > b) inside -= can[s - (b + 1) * x];
        if (inside > 0) nxt[s] = 1;
      }
    }
    can = nxt;
  }
  let total = 0;
  for (let s = 1; s <= m; s++) total += can[s];
  return total;
}

const w = [], lo = [], hi = [];
for (let i = 0; i < data[0]; i++) {
  w.push(data[2 + 3 * i]);
  lo.push(data[3 + 3 * i]);
  hi.push(data[4 + 3 * i]);
}
console.log(countOrders(data[0], data[1], w, lo, hi));
