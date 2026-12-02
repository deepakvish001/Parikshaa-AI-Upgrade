const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// Masks are below 2^30, so JavaScript's 32-bit bitwise operators are safe on them. The pair count is at
// most about 2 * 10^10, below 2^53, so a Number holds it exactly.
const n = data[0];
let cand = Int32Array.from(data.slice(1, 1 + n));
let withb = new Int32Array(n);
let size = n, ans = 0;
for (let b = 29; b >= 0; b--) {
  let m = 0;
  for (let i = 0; i < size; i++) if ((cand[i] >> b) & 1) withb[m++] = cand[i];
  if (m >= 2) {
    const t = cand; cand = withb; withb = t;
    size = m;
    ans |= 1 << b;
  }
}
process.stdout.write(ans + " " + (size * (size - 1)) / 2 + "\n");
