const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], w = data[1];
// Card numbers are at most 10^12, below 2^53, so every Number is exact.
const a = data.slice(2, 2 + n);
const cnt = new Map();
const out = [];
for (let i = 0; i < n; i++) {
  cnt.set(a[i], (cnt.get(a[i]) || 0) + 1);
  if (i >= w) {
    const y = a[i - w];
    const c = cnt.get(y);
    if (c === 1) cnt.delete(y);
    else cnt.set(y, c - 1);
  }
  if (i >= w - 1) out.push(cnt.size);
}
process.stdout.write(out.join("\n") + "\n");
