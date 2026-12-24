const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class BillPad {
  constructor() {
    this.price = [];
    this.gone = [];
    this.stack = [];
    this.heap = [];
    this.live = 0;
  }
  before(a, b) {
    return this.price[a] !== this.price[b] ? this.price[a] > this.price[b] : a < b;
  }
  popTop() {
    const h = this.heap;
    const last = h.pop();
    if (!h.length) return;
    let i = 0;
    for (;;) {
      let c = 2 * i + 1;
      if (c >= h.length) break;
      if (c + 1 < h.length && this.before(h[c + 1], h[c])) c++;
      if (!this.before(h[c], last)) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = last;
  }
  add(price) {
    const line = this.price.length;
    this.price.push(price);
    this.stack.push(line);
    const h = this.heap;
    let i = h.length;
    h.push(line);
    while (i && this.before(line, h[(i - 1) >> 1])) {
      h[i] = h[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    h[i] = line;
    return ++this.live;
  }
  undo() {
    if (!this.live) return 0;
    while (this.gone[this.stack[this.stack.length - 1]]) this.stack.pop();
    const line = this.stack.pop();
    this.gone[line] = true;
    this.live--;
    return this.price[line];
  }
  strikeCostliest() {
    if (!this.live) return 0;
    while (this.gone[this.heap[0]]) this.popTop();
    const line = this.heap[0];
    this.popTop();
    this.gone[line] = true;
    this.live--;
    return this.price[line];
  }
}

let i = 0;
let q = Number(data[i++]);
const pad = new BillPad();
const out = [];
while (q--) {
  const op = data[i++];
  out.push(op === "A" ? pad.add(Number(data[i++])) : op === "U" ? pad.undo() : pad.strikeCostliest());
}
console.log(out.join("\n"));
