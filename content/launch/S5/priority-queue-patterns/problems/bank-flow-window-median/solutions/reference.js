const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A binary heap with a "before" function, because JavaScript has no priority queue.
class Heap {
  constructor(before) {
    this.a = [];
    this.before = before;
  }
  size() {
    return this.a.length;
  }
  top() {
    return this.a[0];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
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
        if (l < a.length && this.before(a[l], a[b])) b = l;
        if (r < a.length && this.before(a[r], a[b])) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

const less = (p, q) => (p[0] !== q[0] ? p[0] < q[0] : p[1] < q[1]);

// Two heaps with lazy deletion by index; values stay within +-2 * 10^9, exact in a Number.
function windowMedians(a, k) {
  const lo = new Heap((p, q) => less(q, p));
  const hi = new Heap(less);
  let loSize = 0;
  let hiSize = 0;
  let start = 0;
  const out = [];
  for (let i = 0; i < a.length; i++) {
    const cur = [a[i], i];
    while (lo.size() > 0 && lo.top()[1] < start) lo.pop();
    if (loSize > 0 && less(cur, lo.top())) {
      lo.push(cur);
      loSize++;
    } else {
      hi.push(cur);
      hiSize++;
    }
    if (i >= k) {
      const j = i - k;
      while (lo.size() > 0 && lo.top()[1] < start) lo.pop();
      if (loSize > 0 && !less(lo.top(), [a[j], j])) loSize--;
      else hiSize--;
      start = j + 1;
    }
    while (loSize > hiSize + 1) {
      while (lo.top()[1] < start) lo.pop();
      hi.push(lo.pop());
      loSize--;
      hiSize++;
    }
    while (loSize < hiSize) {
      while (hi.top()[1] < start) hi.pop();
      lo.push(hi.pop());
      hiSize--;
      loSize++;
    }
    if (i >= k - 1) {
      while (lo.top()[1] < start) lo.pop();
      out.push(lo.top()[0]);
    }
  }
  return out;
}

const t = Number(data[0]);
let pos = 1;
const lines = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  const k = Number(data[pos + 1]);
  pos += 2;
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  lines.push(windowMedians(a, k).join(" "));
}
process.stdout.write(lines.join("\n") + "\n");
