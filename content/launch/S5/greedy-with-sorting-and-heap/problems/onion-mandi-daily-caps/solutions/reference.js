const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of [price, bags] tickets ordered by price. JavaScript has no priority queue.
class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  top() { return this.a[0]; }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let b = i;
        if (l < a.length && a[l][0] < a[b][0]) b = l;
        if (r < a.length && a[r][0] < a[b][0]) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Sell against the cheapest tickets while they are below today's price; then push an undo
// ticket for what was sold and a ticket for today's own bags.
// The profit stays below 5 * 10^14 < 2^53, so plain Numbers are exact.
function bestProfit(price, cap) {
  const tickets = new MinHeap();
  let profit = 0;
  for (let i = 0; i < price.length; i++) {
    const p = price[i], c = cap[i];
    let sold = 0;
    while (sold < c && tickets.size > 0 && tickets.top()[0] < p) {
      const [q, k] = tickets.pop();
      const x = Math.min(k, c - sold);
      profit += (p - q) * x;
      sold += x;
      if (k > x) tickets.push([q, k - x]);
    }
    if (sold > 0) tickets.push([p, sold]);
    tickets.push([p, c]);
  }
  return profit;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const price = new Array(n), cap = new Array(n);
  for (let j = 0; j < n; j++) price[j] = Number(data[pos++]);
  for (let j = 0; j < n; j++) cap[j] = Number(data[pos++]);
  out.push(String(bestProfit(price, cap)));
}
process.stdout.write(out.join("\n") + "\n");
