const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A binary heap of numbers; less(a, b) says which comes first.
class Heap {
  constructor(less) { this.a = []; this.less = less; }
  get size() { return this.a.length; }
  peek() { return this.a[0]; }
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
    const top = a[0], last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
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

// top: min-heap of the k best scores on the board; rest: max-heap of the others.
// Removed scores stay inside a heap until they reach its top: goneTop / goneRest count them.
class TopBoard {
  constructor(k) {
    this.k = k;
    this.top = new Heap((x, y) => x < y);
    this.rest = new Heap((x, y) => x > y);
    this.goneTop = new Int32Array(1000001);
    this.goneRest = new Int32Array(1000001);
    this.topN = 0;
    this.restN = 0;
    this.topSum = 0;
  }
  clean() {
    while (this.top.size > 0 && this.goneTop[this.top.peek()] > 0) this.goneTop[this.top.pop()]--;
    while (this.rest.size > 0 && this.goneRest[this.rest.peek()] > 0) this.goneRest[this.rest.pop()]--;
  }
  add(x) {
    this.clean();
    if (this.topN < this.k) {
      this.top.push(x);
      this.topN++;
      this.topSum += x;
    } else if (x > this.top.peek()) {
      // x joins the best k; the smallest of them moves down to rest.
      const low = this.top.pop();
      this.rest.push(low);
      this.restN++;
      this.top.push(x);
      this.topSum += x - low;
    } else {
      this.rest.push(x);
      this.restN++;
    }
  }
  remove(x) {
    this.clean();
    if (this.topN > 0 && x >= this.top.peek()) {
      // x is one of the best k: mark it gone, then the best of rest moves up.
      this.goneTop[x]++;
      this.topN--;
      this.topSum -= x;
      this.clean();
      if (this.restN > 0) {
        const up = this.rest.pop();
        this.restN--;
        this.top.push(up);
        this.topN++;
        this.topSum += up;
      }
    } else {
      this.goneRest[x]++;
      this.restN--;
    }
  }
  bestSum() { return this.topSum; }
}

const q = Number(data[0]), k = Number(data[1]);
const board = new TopBoard(k);
const out = [];
let pos = 2;
for (let i = 0; i < q; i++) {
  const op = data[pos];
  if (op === "1") { board.add(Number(data[pos + 1])); pos += 2; }
  else if (op === "2") { board.remove(Number(data[pos + 1])); pos += 2; }
  else { out.push(String(board.bestSum())); pos += 1; }
}
process.stdout.write(out.join("\n") + "\n");
