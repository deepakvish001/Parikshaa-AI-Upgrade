const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A max-heap of numbers. JavaScript has no built-in priority queue.
class MaxHeap {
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
      if (a[p] >= a[i]) break;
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
        if (l < a.length && a[l] > a[b]) b = l;
        if (r < a.length && a[r] > a[b]) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Take the courses in order of deadline; if the plan runs past a deadline, drop the longest one.
function bestPlan(dur, due) {
  const order = Array.from({ length: dur.length }, (_, i) => i);
  order.sort((a, b) => due[a] - due[b]);
  const heap = new MaxHeap();
  let total = 0;
  for (const i of order) {
    heap.push(dur[i]);
    total += dur[i];
    if (total > due[i]) total -= heap.pop();
  }
  return [heap.size(), total];
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  pos += 1;
  const dur = new Array(n);
  const due = new Array(n);
  for (let i = 0; i < n; i++) {
    dur[i] = Number(data[pos]);
    due[i] = Number(data[pos + 1]);
    pos += 2;
  }
  out.push(bestPlan(dur, due).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
