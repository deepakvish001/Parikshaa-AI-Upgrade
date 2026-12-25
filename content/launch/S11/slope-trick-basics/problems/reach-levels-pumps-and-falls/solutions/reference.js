const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function put(h, key, id) {
  let at = h.length;
  h.push(null);
  while (at > 0 && h[(at - 1) >> 1][0] > key) {
    h[at] = h[(at - 1) >> 1];
    at = (at - 1) >> 1;
  }
  h[at] = [key, id];
}

function drop(h) {
  const last = h.pop();
  if (h.length === 0) return;
  let p = 0;
  while (2 * p + 1 < h.length) {
    let c = 2 * p + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[p] = h[c];
    p = c;
  }
  h[p] = last;
}

class Bag {
  constructor() {
    this.top = [[], []]; // smallest on top, and largest on top (keys negated)
    this.gone = [];
    this.size = 0;
  }
  add(x) {
    put(this.top[0], x, this.gone.length);
    put(this.top[1], -x, this.gone.length);
    this.gone.push(false);
    this.size++;
  }
  take(side) {
    const h = this.top[side];
    while (this.gone[h[0][1]]) drop(h);
    const [key, id] = h[0];
    this.gone[id] = true;
    drop(h);
    this.size--;
    return side ? -key : key;
  }
}

function canalCost(a, u, d) {
  const low = new Bag();
  const high = new Bag();
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    low.add(a[i]);
    high.add(a[i]);
    let big = low.take(1);
    let small = high.take(0);
    if (big > small) {
      total += big - small;
      [big, small] = [small, big];
    }
    low.add(big);
    high.add(small);
    if (i + 1 === a.length) break;
    while (low.size > d[i]) low.take(0);
    while (high.size > u[i]) high.take(1);
  }
  return total;
}

const n = data[0];
console.log(canalCost(data.slice(1, n + 1), data.slice(n + 1, 2 * n), data.slice(2 * n)));
