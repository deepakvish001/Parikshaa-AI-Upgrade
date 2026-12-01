const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// A small array heap; better(a, b) says which value belongs nearer the top.
class Heap {
  constructor(better) { this.a = []; this.better = better; }
  get size() { return this.a.length; }
  top() { return this.a[0]; }
  push(v) {
    const a = this.a;
    let i = a.length;
    a.push(v);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.better(a[i], a[p])) break;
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
        let m = i;
        if (l < a.length && this.better(a[l], a[m])) m = l;
        if (r < a.length && this.better(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

// The sum stays below 10^11, far below 2^53, so a Number is exact.
function middleSum(scores) {
  const low = new Heap((x, y) => x > y); // max-heap: the smaller half
  const high = new Heap((x, y) => x < y); // min-heap: the bigger half
  let total = 0;
  for (const x of scores) {
    if (low.size === 0 || x <= low.top()) low.push(x);
    else high.push(x);
    if (low.size > high.size + 1) high.push(low.pop());
    else if (high.size > low.size) low.push(high.pop());
    total += low.top();
  }
  return total;
}

const n = Number(data[0]);
const scores = [];
for (let i = 0; i < n; i++) scores.push(Number(data[1 + i]));
process.stdout.write(String(middleSum(scores)) + "\n");
