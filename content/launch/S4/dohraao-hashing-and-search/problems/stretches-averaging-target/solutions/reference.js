const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++];
// Running totals stay below 2 * 10^14 in size and the answer below 2.1 * 10^10, both far under 2^53,
// so plain Numbers hold them exactly.
const seen = new Map();
seen.set(0, 1);   // before trip 1 the running total is 0
let total = 0, ans = 0;
for (let i = 0; i < n; i++) {
  total += data[pos++] - k;
  const before = seen.get(total) || 0;
  ans += before;
  seen.set(total, before + 1);
}
process.stdout.write(ans + "\n");
