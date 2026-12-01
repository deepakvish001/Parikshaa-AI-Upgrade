const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
// Codes are at most 10^9, far below 2^53, so plain numbers are exact keys.
const cnt = new Map();
const out = [];
for (let i = 0; i < n; i++) {
  cnt.set(a[i], (cnt.get(a[i]) || 0) + 1);
  if (i >= k) {
    const y = a[i - k];
    const c = cnt.get(y) - 1;
    if (c === 0) cnt.delete(y);
    else cnt.set(y, c);
  }
  if (i >= k - 1) out.push(cnt.size);
}
process.stdout.write(out.join(" ") + "\n");
