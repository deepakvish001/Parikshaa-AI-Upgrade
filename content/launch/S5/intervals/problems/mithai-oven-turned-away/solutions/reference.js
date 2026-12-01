const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small binary min-heap of numbers.
class MinHeap {
  constructor() {
    this.a = [];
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
    const last = a.pop();
    if (a.length === 0) return;
    a[0] = last;
    let i = 0;
    for (;;) {
      let s = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < a.length && a[l] < a[s]) s = l;
      if (r < a.length && a[r] < a[s]) s = r;
      if (s === i) break;
      [a[s], a[i]] = [a[i], a[s]];
      i = s;
    }
  }
  top() {
    return this.a[0];
  }
  size() {
    return this.a.length;
  }
}

// orders: [l, r] in register order; an order needs one oven during [l, r).
function turnedAway(orders, k) {
  // Array.prototype.sort is stable, so equal starts keep the register order.
  const byStart = orders.slice().sort((a, b) => a[0] - b[0]);
  const busy = new MinHeap(); // end times of the busy ovens
  let away = 0;
  for (const [l, r] of byStart) {
    while (busy.size() > 0 && busy.top() <= l) busy.pop(); // free again
    if (busy.size() < k) busy.push(r);
    else away += 1;
  }
  return away;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const orders = [];
  for (let i = 0; i < n; i++, pos += 2) orders.push([Number(data[pos]), Number(data[pos + 1])]);
  out.push(String(turnedAway(orders, k)));
}
process.stdout.write(out.join("\n") + "\n");
