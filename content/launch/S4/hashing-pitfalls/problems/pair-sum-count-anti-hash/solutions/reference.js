const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
// Codes are at most 10^12 and k at most 2 * 10^12, so every Number here is exact (below 2^53),
// and so is the answer, at most about 2 * 10^10.
const cnt = new Map();
let ans = 0;
for (let i = 2; i < 2 + n; i++) {
  const x = data[i];
  ans += cnt.get(k - x) || 0;
  cnt.set(x, (cnt.get(x) || 0) + 1);
}
process.stdout.write(ans + "\n");
