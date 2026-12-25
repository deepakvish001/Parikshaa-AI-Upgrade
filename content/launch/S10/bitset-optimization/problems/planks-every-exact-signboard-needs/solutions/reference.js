const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// returns null when there is no filling
function neededPlanks(w, a) {
  const n = a.length;
  const words = (w >>> 5) + 1;
  const before = [new Uint32Array(words)];
  before[0][0] = 1;
  for (let i = 0; i < n; i++) {
    const from = before[i];
    const to = from.slice();
    const q = a[i] >>> 5;
    const r = a[i] & 31;
    for (let k = q; k < words; k++) {
      let v = from[k - q] << r;
      if (r > 0 && k > q) v |= from[k - q - 1] >>> (32 - r);
      to[k] |= v;
    }
    before.push(to);
  }
  if (((before[n][w >>> 5] >>> (w & 31)) & 1) === 0) return null;
  const open = new Uint32Array(words);
  open[w >>> 5] |= 1 << (w & 31);
  const needed = [];
  for (let i = n - 1; i >= 0; i--) {
    const from = before[i];
    let other = false;
    for (let k = 0; k < words && !other; k++) other = (from[k] & open[k]) !== 0;
    if (!other) needed.push(i + 1);
    const q = a[i] >>> 5;
    const r = a[i] & 31;
    for (let k = 0; k + q < words; k++) {
      let v = open[k + q] >>> r;
      if (r > 0 && k + q + 1 < words) v |= open[k + q + 1] << (32 - r);
      open[k] |= v;
    }
  }
  return needed.reverse();
}

const needed = neededPlanks(data[1], data.slice(2, 2 + data[0]));
if (needed === null) console.log(-1);
else {
  console.log(needed.length);
  if (needed.length) console.log(needed.join(" "));
}
