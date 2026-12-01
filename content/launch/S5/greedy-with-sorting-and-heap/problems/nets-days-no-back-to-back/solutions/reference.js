const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small max-heap of [value, day] pairs. JavaScript has no priority queue.
class MaxHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  top() { return this.a[0]; }
  above(x, y) { return x[0] > y[0] || (x[0] === y[0] && x[1] < y[1]); }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.above(a[i], a[p])) break;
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
        if (l < a.length && this.above(a[l], a[b])) b = l;
        if (r < a.length && this.above(a[r], a[b])) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

const NONE = -1e18;  // "this choice does not exist"; real totals stay below 2^53

// Regret greedy: take the best day, join it with its neighbours into a day worth
// left + right - itself, so that taking the joined day later undoes the first choice.
function bestPoints(a, k) {
  const n = a.length;
  const val = a.slice();
  const left = new Int32Array(n), right = new Int32Array(n);
  const alive = new Uint8Array(n).fill(1);
  const heap = new MaxHeap();
  for (let i = 0; i < n; i++) {
    left[i] = i - 1;
    right[i] = i + 1;
    heap.push([a[i], i]);
  }
  let total = 0;
  for (let step = 0; step < k; step++) {
    while (!alive[heap.top()[1]] || heap.top()[0] !== val[heap.top()[1]]) heap.pop();
    const i = heap.pop()[1];
    total += val[i];
    const l = left[i], r = right[i];
    const lv = l >= 0 ? val[l] : NONE;
    const rv = r < n ? val[r] : NONE;
    const newval = lv > NONE && rv > NONE ? lv + rv - val[i] : NONE;
    val[i] = newval;
    if (l >= 0) {
      alive[l] = 0;
      left[i] = left[l];
      if (left[i] >= 0) right[left[i]] = i;
    }
    if (r < n) {
      alive[r] = 0;
      right[i] = right[r];
      if (right[i] < n) left[right[i]] = i;
    }
    if (newval > NONE) {
      heap.push([newval, i]);
    } else {
      alive[i] = 0;
      if (left[i] >= 0) right[left[i]] = right[i];
      if (right[i] < n) left[right[i]] = left[i];
    }
  }
  return total;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]), k = Number(data[pos++]);
  const a = new Array(n);
  for (let j = 0; j < n; j++) a[j] = Number(data[pos++]);
  out.push(String(bestPoints(a, k)));
}
process.stdout.write(out.join("\n") + "\n");
