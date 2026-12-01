const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const p = data.slice(1, 1 + n);
// Every total stays below about 2 * 10^14, far below 2^53, so a plain Number is exact.
const seen = new Set();
let l = 0, s = 0, best = 0;
for (let r = 0; r < n; r++) {
  const x = p[r];
  while (seen.has(x)) {   // drop rounds from the left until the old x is gone
    seen.delete(p[l]);
    s -= p[l];
    l++;
  }
  seen.add(x);
  s += x;
  if (s > best) best = s;
}
process.stdout.write(best + "\n");
