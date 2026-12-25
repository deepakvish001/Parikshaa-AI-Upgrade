const data = require("fs").readFileSync(0, "utf8").split("\n");

class MinHeap {
  constructor() { this.v = []; }
  less(a, b) { return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]); }
  push(e) {
    const v = this.v;
    let i = v.length;
    v.push(e);
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (!this.less(e, v[up])) break;
      v[i] = v[up];
      i = up;
    }
    v[i] = e;
  }
  pop() {
    const v = this.v;
    const top = v[0];
    const e = v.pop();
    let i = 0;
    while (2 * i + 1 < v.length) {
      let c = 2 * i + 1;
      if (c + 1 < v.length && this.less(v[c + 1], v[c])) c++;
      if (!this.less(v[c], e)) break;
      v[i] = v[c];
      i = c;
    }
    if (v.length) v[i] = e;
    return top;
  }
}

// Return the answer lines of the BUY commands, in order.
function runStore(q, kind, a, b) {
  const seller = [0], price = [0], sold = [false];
  const own = new Map(), paused = new Set(), common = new MinHeap(), out = [];
  const offer = (s) => {
    const h = own.get(s);
    if (!h) return;
    while (h.v.length && (sold[h.v[0][1]] || price[h.v[0][1]] !== h.v[0][0])) h.pop();
    if (h.v.length && !paused.has(s)) common.push([h.v[0][0], h.v[0][1], s]);
  };
  for (let i = 0; i < q; i++) {
    const word = kind[i];
    if (word === "ADD") {
      const x = seller.length;
      seller.push(a[i]);
      price.push(b[i]);
      sold.push(false);
      if (!own.has(a[i])) own.set(a[i], new MinHeap());
      own.get(a[i]).push([b[i], x]);
      offer(a[i]);
    } else if (word === "PRICE") {
      const x = a[i];
      if (!sold[x]) {
        price[x] = b[i];
        own.get(seller[x]).push([b[i], x]);
        offer(seller[x]);
      }
    } else if (word === "PAUSE") {
      paused.add(a[i]);
    } else if (word === "RESUME") {
      paused.delete(a[i]);
      offer(a[i]);
    } else {
      let found = "-1";
      while (common.v.length) {
        const [p, x, s] = common.pop();
        const h = own.get(s);
        if (!sold[x] && price[x] === p && !paused.has(s) && h.v.length && h.v[0][0] === p && h.v[0][1] === x) {
          sold[x] = true;
          found = x + " " + p;
          offer(s);
          break;
        }
      }
      out.push(found);
    }
  }
  return out;
}

const q = Number(data[0]);
const kind = [], a = [], b = [];
for (let i = 1; i <= q; i++) {
  const w = data[i].trim().split(/\s+/);
  kind.push(w[0]);
  a.push(Number(w[1] || 0));
  b.push(Number(w[2] || 0));
}
console.log(runStore(q, kind, a, b).join("\n"));
