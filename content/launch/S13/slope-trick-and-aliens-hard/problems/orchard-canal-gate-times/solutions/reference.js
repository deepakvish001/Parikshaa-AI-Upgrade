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

// Lists are 1-based. Return the smallest number of complaints.
function leastShift(n, wish, parent, low, high) {
  // The true value of a bend point is the stored one plus the offset; `before` holds negated places.
  const part = [null];
  for (let v = 1; v <= n; v++) {
    const p = { before: new Heap(), after: new Heap(), boff: 0, aoff: 0 };
    p.before.push(-wish[v]);
    p.after.push(wish[v]);
    part.push(p);
  }
  // Adds max(0, at - x) and returns how much the lowest value rises.
  const tilt = (near, noff, far, foff, at) => {
    const place = near.a[0] + noff;
    if (place >= at) {
      far.push(-at - foff);
      return 0;
    }
    near.pop();
    near.push(at - noff);
    far.push(-place - foff);
    return at - place;
  };
  let total = 0;
  for (let v = n; v > 1; v--) {
    let small = part[v], big = part[parent[v]];
    small.boff += high[v];
    small.aoff -= low[v];
    if (big.before.a.length < small.before.a.length) [small, big] = [big, small];
    for (const x of small.before.a) total += tilt(big.after, big.aoff, big.before, big.boff, -x - small.boff);
    for (const x of small.after.a) total += tilt(big.before, big.boff, big.after, big.aoff, -x - small.aoff);
    part[parent[v]] = big;
    part[v] = null;
  }
  return total;
}

const n = data[0];
const wish = [0, ...data.slice(1, n + 1)];
const parent = [0, 0], low = [0, 0], high = [0, 0];
for (let i = n + 1; i < data.length; i += 3) {
  parent.push(data[i]);
  low.push(data[i + 1]);
  high.push(data[i + 2]);
}
console.log(leastShift(n, wish, parent, low, high));
