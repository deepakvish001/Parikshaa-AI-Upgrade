const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], p = data[1];
// The total is at most 2 * 10^14 and every prefix residue plus a value is below 2 * 10^9,
// so plain Numbers stay exact.
let total = 0;
for (let i = 0; i < n; i++) total += data[2 + i];
const need = total % p;
if (need === 0) {
  console.log(0);
} else {
  const last = new Map([[0, 0]]);   // residue of a prefix -> the LAST prefix length with it
  let pre = 0, best = n;
  for (let j = 1; j <= n; j++) {
    pre = (pre + data[1 + j]) % p;
    const want = (((pre - need) % p) + p) % p;
    const at = last.get(want);
    if (at !== undefined && j - at < best) best = j - at;
    last.set(pre, j);
  }
  console.log(best < n ? best : -1);
}
