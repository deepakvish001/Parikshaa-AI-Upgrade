const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small max-heap of numbers.
class MaxHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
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

// Sort the halwais by arrival day. When halwai i is the last to arrive, the best team is
// halwai i plus the cheapest of the earlier ones, so keep the k smallest fees seen so far
// in a max-heap and their sum. Costs stay below 2^53 here (rent <= 10^6), so a Number is exact.
function leastCost(arrive, fee, k, rent) {
  const order = arrive.map((_, i) => i).sort((x, y) => arrive[x] - arrive[y]);
  const heap = new MaxHeap();
  let total = 0;
  let best = -1;
  for (const i of order) {
    heap.push(fee[i]);
    total += fee[i];
    if (heap.size > k) total -= heap.pop();
    if (heap.size === k) {
      const cost = rent * arrive[i] + total;
      if (best < 0 || cost < best) best = cost;
    }
  }
  return best;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const rent = Number(data[pos++]);
  const arrive = new Array(n);
  const fee = new Array(n);
  for (let i = 0; i < n; i++) {
    arrive[i] = Number(data[pos++]);
    fee[i] = Number(data[pos++]);
  }
  out.push(String(leastCost(arrive, fee, k, rent)));
}
process.stdout.write(out.join("\n") + "\n");
