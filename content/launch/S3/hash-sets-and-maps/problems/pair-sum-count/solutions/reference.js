// One pass with a Map from value to how many times it was seen. Every number here is far
// below 2^53 (values and K - x are at most 3 * 10^9, the answer about 5 * 10^9), so plain
// Numbers are exact and BigInt is not needed.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const count = new Map();
let pairs = 0;
for (let j = 0; j < n; j++) {
  const x = Number(data[2 + j]);
  pairs += count.get(k - x) || 0;
  count.set(x, (count.get(x) || 0) + 1);
}
process.stdout.write(pairs + "\n");
