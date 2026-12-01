const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A min-heap of numbers. JavaScript has no built-in priority queue.
class MinHeap {
  constructor() {
    this.a = [];
  }
  size() {
    return this.a.length;
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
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
        const l = 2 * i + 1;
        const r = l + 1;
        let b = i;
        if (l < a.length && a[l] < a[b]) b = l;
        if (r < a.length && a[r] < a[b]) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Each player in turn is the least fit member; keep the k largest runs of the fitter players.
// The total of runs stays below 2^53, but total * fitness can reach 10^17, so the product uses BigInt.
function strongestSquad(runs, fit, k) {
  const order = Array.from({ length: runs.length }, (_, i) => i);
  order.sort((a, b) => fit[b] - fit[a]);
  const heap = new MinHeap();
  let total = 0;
  let best = 0n;
  for (const i of order) {
    heap.push(runs[i]);
    total += runs[i];
    if (heap.size() > k) total -= heap.pop();
    const s = BigInt(total) * BigInt(fit[i]);
    if (s > best) best = s;
  }
  return best;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  const k = Number(data[pos + 1]);
  pos += 2;
  const runs = new Array(n);
  const fit = new Array(n);
  for (let i = 0; i < n; i++) {
    runs[i] = Number(data[pos]);
    fit[i] = Number(data[pos + 1]);
    pos += 2;
  }
  out.push(strongestSquad(runs, fit, k).toString());
}
process.stdout.write(out.join("\n") + "\n");
