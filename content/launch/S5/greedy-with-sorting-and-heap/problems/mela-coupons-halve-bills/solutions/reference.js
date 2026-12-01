const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small max-heap of numbers.
class MaxHeap {
  constructor() {
    this.a = [];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0 && a[(i - 1) >> 1] < a[i]) {
      const p = (i - 1) >> 1;
      [a[i], a[p]] = [a[p], a[i]];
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
        if (l < a.length && a[l] > a[b]) b = l;
        if (r < a.length && a[r] > a[b]) b = r;
        if (b === i) break;
        [a[i], a[b]] = [a[b], a[i]];
        i = b;
      }
    }
    return top;
  }
}

// Each coupon halves one bill (rounding down), and coupons may stack on the same bill.
// Greedy: the next coupon always goes on the biggest bill right now, because it saves the most.
function leastTotal(prices, k) {
  const heap = new MaxHeap();
  for (const x of prices) heap.push(x);
  for (let used = 0; used < k; used++) {
    if (heap.a[0] === 0) break;
    const big = heap.pop();
    heap.push(Math.floor(big / 2));
  }
  let total = 0;
  for (const x of heap.a) total += x;
  return total;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const prices = new Array(n);
  for (let i = 0; i < n; i++) prices[i] = Number(data[pos++]);
  out.push(String(leastTotal(prices, k)));
}
process.stdout.write(out.join("\n") + "\n");
