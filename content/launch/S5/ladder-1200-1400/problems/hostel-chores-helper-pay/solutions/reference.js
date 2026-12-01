const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A max-heap of numbers.
class MaxHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0 && a[(i - 1) >> 1] < a[i]) {
      const q = (i - 1) >> 1;
      [a[i], a[q]] = [a[q], a[i]];
      i = q;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0], last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l] > a[m]) m = l;
        if (r < a.length && a[r] > a[m]) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

// Helpers from the weakest up. Before a helper chooses, every chore he is strong enough for
// goes into a max-heap of pay; he takes the best-paying one.
function bestPay(r, p, s) {
  const n = r.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => r[a] - r[b]);
  const helpers = s.slice().sort((a, b) => a - b);
  const heap = new MaxHeap();
  let total = 0, i = 0;
  for (const strength of helpers) {
    while (i < n && r[order[i]] <= strength) {
      heap.push(p[order[i]]);
      i++;
    }
    if (heap.size > 0) total += heap.pop();
  }
  return total;
}

const n = Number(data[0]), m = Number(data[1]);
const r = data.slice(2, 2 + n).map(Number);
const p = data.slice(2 + n, 2 + 2 * n).map(Number);
const s = data.slice(2 + 2 * n, 2 + 2 * n + m).map(Number);
console.log(String(bestPay(r, p, s)));
