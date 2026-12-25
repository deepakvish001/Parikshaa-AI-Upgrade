const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function busiestHours(t, d) {
  const orders = t.map((x, i) => [d[i], x]).sort((a, b) => a[0] - b[0]);
  const reach = new Uint32Array(31252);
  reach[0] = 1;
  for (const [last, s] of orders) {
    const room = last - s;
    if (room < 0) continue;
    const q = s >>> 5;
    const r = s & 31;
    const cut = room >>> 5;
    const keep = 0xffffffff >>> (31 - (room & 31));
    for (let w = last >>> 5; w >= q; w--) {
      const from = w - q;
      let v = 0;
      if (from <= cut) v = (from === cut ? reach[from] & keep : reach[from]) << r;
      if (r > 0 && from > 0 && from - 1 <= cut) {
        const low = from - 1 === cut ? reach[from - 1] & keep : reach[from - 1];
        v |= low >>> (32 - r);
      }
      reach[w] |= v;
    }
  }
  let best = 1000000;
  while (((reach[best >>> 5] >>> (best & 31)) & 1) === 0) best--;
  return best;
}

const t = [];
const d = [];
for (let i = 0; i < data[0]; i++) {
  t.push(data[1 + 2 * i]);
  d.push(data[2 + 2 * i]);
}
console.log(busiestHours(t, d));
