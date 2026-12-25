const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestWidth(g, a, b) {
  const reach = new Uint32Array(31251);
  reach[0] = 1;
  let base = 0;
  let top = 0;
  for (let i = 0; i < a.length; i++) {
    base += Math.min(a[i], b[i]);
    const s = Math.abs(a[i] - b[i]);
    const q = s >>> 5;
    const r = s & 31;
    top += s;
    for (let w = top >>> 5; w >= q; w--) {
      let v = reach[w - q] << r;
      if (r > 0 && w > q) v |= reach[w - q - 1] >>> (32 - r);
      reach[w] |= v;
    }
  }
  const want = g - base;
  if (want <= 0) return base;
  const has = (x) => x >= 0 && x <= top && ((reach[x >>> 5] >>> (x & 31)) & 1) === 1;
  for (let d = 0; ; d++) {
    if (has(want - d)) return base + want - d;
    if (has(want + d)) return base + want + d;
  }
}

const n = data[0];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(bestWidth(data[1], a, b));
