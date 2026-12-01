const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), m = Number(data[pos++]);
// Totals reach 2 * 10^14 in size, below 2^53, so plain Numbers are exact.
const a = new Array(n), b = new Array(m);
let sa = 0, sb = 0;
for (let i = 0; i < n; i++) { a[i] = Number(data[pos++]); sa += a[i]; }
for (let j = 0; j < m; j++) { b[j] = Number(data[pos++]); sb += b[j]; }
const diff = sa - sb;
let ans = "-1";
if (diff % 2 === 0) {
  const d = diff / 2;   // swapping a[i] and b[j] works exactly when a[i] - b[j] = d
  const first = new Map();   // balance in B -> its first position (1-based)
  for (let j = 0; j < m; j++) if (!first.has(b[j])) first.set(b[j], j + 1);
  for (let i = 0; i < n; i++) {
    const j = first.get(a[i] - d);
    if (j !== undefined) { ans = `${i + 1} ${j}`; break; }
  }
}
process.stdout.write(ans + "\n");
