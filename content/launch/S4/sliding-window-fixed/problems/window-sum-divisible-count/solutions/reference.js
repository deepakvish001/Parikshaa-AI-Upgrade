const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++], m = data[pos++], r = data[pos++];
const p = data.slice(pos, pos + n);
// Every window total is below 2^53 in size (at most 2 * 10^14), so a plain Number holds it exactly.
let s = 0;
let count = 0;
for (let i = 0; i < n; i++) {
  s += p[i];
  if (i >= k) s -= p[i - k];
  if (i >= k - 1) {
    const rem = ((s % m) + m) % m;   // JavaScript % keeps the sign of s
    if (rem === r) count++;
  }
}
process.stdout.write(String(count) + "\n");
