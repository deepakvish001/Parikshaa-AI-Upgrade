const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// Every code is below 2^30, so ^ on plain numbers is exact (it works on 32-bit integers).
const a = Int32Array.from(data.slice(1, 1 + n));
a.sort();   // a typed array sorts by number, not as text
let best = (1 << 30) - 1;
for (let i = 1; i < n; i++) {
  const x = a[i - 1] ^ a[i];
  if (x < best) best = x;
}
process.stdout.write(best + "\n");
