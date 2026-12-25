const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestLaddoos(a, b, k) {
  let best = new Array(k).fill(Infinity);
  best[0] = 0;
  for (let i = 0; i < a.length; i++) {
    const nw = new Array(k).fill(Infinity);
    for (const tray of [a[i], b[i]]) {
      const shift = tray % k;
      for (let r = 0; r < k; r++) {
        const s = (r + shift) % k;
        if (best[r] + tray < nw[s]) nw[s] = best[r] + tray;
      }
    }
    best = nw;
  }
  return best[0] === Infinity ? -1 : best[0];
}

const n = data[0];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(String(fewestLaddoos(a, b, data[1])));
