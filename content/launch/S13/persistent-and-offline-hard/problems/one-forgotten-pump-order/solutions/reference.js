const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// orders[i] = [k, l, r, b], k = 1 is fill and k = 2 is drain. Return the q totals.
function totalsWithoutOne(h, orders) {
  const n = h.length;
  const q = orders.length;
  const TOP = 1000000000;
  let size = 1;
  while (size < q) size *= 2;
  // a node turns x into min(max(x, low), high)
  const low = new Int32Array(2 * size).fill(-1);
  const high = new Int32Array(2 * size).fill(TOP);
  const on = (x, a, b) => Math.min(Math.max(x, a), b);
  const decides = (at, need) => low[at] >= need || high[at] < need;
  const opens = Array.from({ length: n + 2 }, () => []);
  orders.forEach(([k, l, r, b], i) => {
    opens[l].push(k === 1 ? [i, b, TOP] : [i, -1, b]);
    opens[r + 1].push([i, -1, TOP]);
  });
  const change = new Array(q).fill(0);
  let total = 0;
  for (let well = 1; well <= n; well++) {
    for (const [i, a, b] of opens[well]) {
      let at = i + size;
      low[at] = a;
      high[at] = b;
      for (at >>= 1; at; at >>= 1) {
        const c = low[2 * at + 1];
        const d = high[2 * at + 1];
        low[at] = on(low[2 * at], c, d);
        high[at] = on(high[2 * at], c, d);
      }
    }
    const x = h[well - 1];
    const v = on(x, low[1], high[1]);
    total += v;
    for (let need = v; need <= v + 1; need++) {
      // the last order that alone decides whether the water is at least need
      if (!decides(1, need)) continue;
      let at = 1;
      while (at < size) at = decides(2 * at + 1, need) ? 2 * at + 1 : 2 * at;
      const order = at - size;
      let a = -1; // all the other orders together
      let b = TOP;
      for (; at > 1; at >>= 1) {
        const c = low[at ^ 1];
        const d = high[at ^ 1];
        if (at & 1) [a, b] = [on(c, a, b), on(d, a, b)];
        else [a, b] = [on(a, c, d), on(b, c, d)];
      }
      change[order] += on(x, a, b) - v;
    }
  }
  return change.map((c) => c + total);
}

const [n, q] = data;
const orders = [];
for (let i = 0; i < q; i++) orders.push(data.slice(2 + n + 4 * i, 6 + n + 4 * i));
console.log(totalsWithoutOne(data.slice(2, 2 + n), orders).join(" "));
