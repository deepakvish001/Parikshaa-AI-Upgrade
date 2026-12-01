const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const m = 2 * n;
// Every total is below 2^53 (at most 2 * 10^5 * 10^9), so a plain Number holds it exactly.
// Send everyone to centre B first; moving student i to A changes the total by d[i] = a[i] - b[i].
const d = new Float64Array(m);
let total = 0;
for (let i = 0; i < m; i++) {
  const a = data[1 + 2 * i], b = data[2 + 2 * i];
  total += b;
  d[i] = a - b;
}
d.sort();   // a typed array sorts by numeric value
for (let k = 0; k < n; k++) total += d[k];
process.stdout.write(total + "\n");
