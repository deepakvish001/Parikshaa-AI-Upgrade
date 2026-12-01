const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of numbers.
class MinHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
  }
  top() {
    return this.a[0];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0 && a[(i - 1) >> 1] > a[i]) {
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
        if (l < a.length && a[l] < a[b]) b = l;
        if (r < a.length && a[r] < a[b]) b = r;
        if (b === i) break;
        [a[i], a[b]] = [a[b], a[i]];
        i = b;
      }
    }
    return top;
  }
}

// Go through the pairs from the smallest size up. A runner "opens" once the size reaches lo,
// and stays useful until the size passes hi. Among the open runners, give the pair to the one
// whose range ends first: a min-heap of hi.
function mostRunners(lo, hi, sizes) {
  const order = lo.map((_, i) => i).sort((x, y) => lo[x] - lo[y]);
  const sorted = sizes.slice().sort((x, y) => x - y);
  const openEnds = new MinHeap();
  let p = 0;
  let matched = 0;
  for (const s of sorted) {
    while (p < order.length && lo[order[p]] <= s) {
      openEnds.push(hi[order[p]]);
      p++;
    }
    while (openEnds.size > 0 && openEnds.top() < s) openEnds.pop();
    if (openEnds.size > 0) {
      openEnds.pop();
      matched++;
    }
  }
  return matched;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const lo = new Array(n);
  const hi = new Array(n);
  for (let i = 0; i < n; i++) {
    lo[i] = Number(data[pos++]);
    hi[i] = Number(data[pos++]);
  }
  const sizes = new Array(m);
  for (let j = 0; j < m; j++) sizes[j] = Number(data[pos++]);
  out.push(String(mostRunners(lo, hi, sizes)));
}
process.stdout.write(out.join("\n") + "\n");
