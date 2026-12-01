const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
const k = new Set(a).size;   // how many different sweets the whole row sells
const cnt = new Map();       // sweet -> stalls of the block that sell it; zeros are deleted
let bestLen = n + 1, bestL = 0, l = 0;
for (let r = 0; r < n; r++) {
  cnt.set(a[r], (cnt.get(a[r]) || 0) + 1);
  while (cnt.size === k) {
    if (r - l + 1 < bestLen) {
      bestLen = r - l + 1;
      bestL = l;
    }
    const y = a[l];
    const c = cnt.get(y) - 1;
    if (c === 0) cnt.delete(y); else cnt.set(y, c);
    l++;
  }
}
process.stdout.write(`${bestL + 1} ${bestL + bestLen}\n`);
