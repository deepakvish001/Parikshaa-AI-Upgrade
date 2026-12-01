// JavaScript has no heap, so this is a small binary MIN-heap class with a "less" test. busy
// holds [end, room] (earliest end on top), free holds room numbers (lowest on top). The sort
// of meeting numbers is stable (ES2019+), and the comparator returns a number, not a boolean.
class Heap {
  constructor(less) {
    this.a = [];
    this.less = less;
  }
  get size() {
    return this.a.length;
  }
  top() {
    return this.a[0];
  }
  push(x) {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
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
        let m = i;
        const l = 2 * i + 1;
        const r = l + 1;
        if (l < a.length && this.less(a[l], a[m])) m = l;
        if (r < a.length && this.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const S = new Array(n);
const E = new Array(n);
for (let i = 0; i < n; i++) {
  S[i] = data[1 + 2 * i];
  E[i] = data[2 + 2 * i];
}
const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => S[a] - S[b] || a - b);
const busy = new Heap((x, y) => x[0] < y[0]);
const free = new Heap((x, y) => x < y);
const room = new Array(n);
let opened = 0;
for (const i of order) {
  while (busy.size > 0 && busy.top()[0] <= S[i]) free.push(busy.pop()[1]);
  const r = free.size > 0 ? free.pop() : ++opened;
  room[i] = r;
  busy.push([E[i], r]);
}
process.stdout.write(opened + "\n" + room.join(" ") + "\n");
