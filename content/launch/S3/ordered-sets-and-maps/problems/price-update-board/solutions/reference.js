// JavaScript has no TreeSet. price (a Map) holds each id's price now. lo and hi are binary
// heaps of [price, id] pairs: lo puts the smallest price first, hi the largest, and both put
// the smaller id first on a tie. A new price is only pushed; a stale pair is thrown away when
// it reaches the top and price.get(id) no longer matches it.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
function makeHeap(before) {
  const a = [];
  return {
    a,
    push(x) {
      a.push(x);
      let i = a.length - 1;
      while (i > 0) {
        const up = (i - 1) >> 1;
        if (!before(a[i], a[up])) break;
        [a[i], a[up]] = [a[up], a[i]];
        i = up;
      }
    },
    pop() {
      const last = a.pop();
      if (a.length === 0) return;
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let best = i;
        if (l < a.length && before(a[l], a[best])) best = l;
        if (r < a.length && before(a[r], a[best])) best = r;
        if (best === i) break;
        [a[i], a[best]] = [a[best], a[i]];
        i = best;
      }
    },
  };
}
const lo = makeHeap((x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]));
const hi = makeHeap((x, y) => x[0] > y[0] || (x[0] === y[0] && x[1] < y[1]));
const price = new Map();
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const op = data[pos];
  if (op === "set") {
    const i = Number(data[pos + 1]);
    const p = Number(data[pos + 2]);
    pos += 3;
    price.set(i, p);
    lo.push([p, i]);
    hi.push([p, i]);
    continue;
  }
  pos += 1;
  if (price.size === 0) {
    out.push("NONE");
    continue;
  }
  const h = op === "cheapest" ? lo : hi;
  while (price.get(h.a[0][1]) !== h.a[0][0]) h.pop();
  out.push(String(h.a[0][1]));
}
process.stdout.write(out.join("\n") + "\n");
