const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Heap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    let i = a.length;
    a.push(x);
    while (i > 0 && a[(i - 1) >> 1] > x) {
      a[i] = a[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    a[i] = x;
  }
  pop() {
    const a = this.a, top = a[0], x = a.pop(), len = a.length;
    if (len === 0) return top;
    let i = 0;
    while (2 * i + 1 < len) {
      let c = 2 * i + 1;
      if (c + 1 < len && a[c + 1] < a[c]) c++;
      if (a[c] >= x) break;
      a[i] = a[c];
      i = c;
    }
    a[i] = x;
    return top;
  }
}

// Return the smallest total cost, or -1.
function cheapestMoves(n, stock, low, high, right, left) {
  const sum = (v) => v.reduce((x, y) => x + y, 0);
  const everything = sum(stock);
  if (everything < sum(low) || everything > sum(high)) return -1;
  // A piece is place * 16 + weight; weight 15 never runs out. Places in lheap are negated.
  const tilt = (near, noff, far, foff, at, weight) => {
    let rise = 0, moved = 0;
    while (weight > 0) {
      const top = near.a[0], stored = Math.floor(top / 16);
      const place = stored + noff, amount = top - stored * 16;
      if (place >= at) break;
      const part = Math.min(weight, amount);
      rise += part * (at - place);
      far.push((-place - foff) * 16 + part);
      if (amount !== 15) {
        near.pop();
        if (part < amount) near.push(top - part);
      }
      weight -= part;
      moved += part;
    }
    if (weight > 0) far.push((-at - foff) * 16 + weight);
    if (moved > 0) near.push((at - noff) * 16 + moved);
    return rise;
  };
  const valueAt = (heap, off, at) => {
    let total = 0;
    for (const piece of heap.a) {
      const stored = Math.floor(piece / 16);
      total += Math.max(0, at - stored - off) * (piece - stored * 16);
    }
    return total;
  };
  const lheap = new Heap(), rheap = new Heap();
  lheap.push(15);
  rheap.push(15);
  let loff = 0, roff = 0, floor = 0, now = 0;
  for (let i = 0; i + 1 < n; i++) {
    loff -= low[i];
    roff += high[i];
    now += stock[i];
    floor += tilt(rheap, roff, lheap, loff, now, right[i]);
    floor += tilt(lheap, loff, rheap, roff, -now, left[i]);
  }
  loff -= low[n - 1];
  roff += high[n - 1];
  return floor + valueAt(rheap, roff, everything) + valueAt(lheap, loff, -everything);
}

const n = data[0];
const part = (k) => data.slice(k * n + 1, (k + 1) * n + 1);
console.log(cheapestMoves(n, part(0), part(1), part(2), data.slice(3 * n + 1, 4 * n), data.slice(4 * n, 5 * n - 1)));
