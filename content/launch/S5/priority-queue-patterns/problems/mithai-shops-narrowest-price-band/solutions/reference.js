const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A binary min-heap of [price, shop, index], compared by price and then shop.
class Heap {
  constructor() {
    this.a = [];
  }
  less(x, y) {
    return x[0] !== y[0] ? x[0] < y[0] : x[1] < y[1];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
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
        if (l < a.length && this.less(a[l], a[b])) b = l;
        if (r < a.length && this.less(a[r], a[b])) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// k-way merge with one head per shop; each pop of a new smallest price lo gives the narrowest band from lo.
function narrowestBand(shops) {
  const heap = new Heap();
  let curMax = 0;
  shops.forEach((s, j) => {
    heap.push([s[0], j, 0]);
    curMax = Math.max(curMax, s[0]);
  });
  let best = -1;
  let lo = 0;
  let hi = 0;
  let count = 0;
  let last = -1;
  for (;;) {
    const [v, j, idx] = heap.pop();
    const width = curMax - v;
    if (best === -1 || width < best) {
      best = width;
      lo = v;
      hi = curMax;
      count = 1;
      last = v;
    } else if (width === best && v !== last) {
      count++;
      last = v;
    }
    if (idx + 1 === shops[j].length) break;
    const nxt = shops[j][idx + 1];
    heap.push([nxt, j, idx + 1]);
    curMax = Math.max(curMax, nxt);
  }
  return [lo, hi, count];
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const k = Number(data[pos++]);
  const shops = [];
  for (let j = 0; j < k; j++) {
    const m = Number(data[pos++]);
    const s = new Array(m);
    for (let i = 0; i < m; i++) s[i] = Number(data[pos++]);
    shops.push(s);
  }
  out.push(narrowestBand(shops).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
