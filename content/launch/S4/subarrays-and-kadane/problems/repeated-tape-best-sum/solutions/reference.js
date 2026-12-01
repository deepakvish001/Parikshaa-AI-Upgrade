const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const v = data.slice(2, 2 + n);
let total = 0;   // the value of 1 full copy; at most 10^9 in size, exact as a Number
for (const x of v) total += x;
// Kadane on 1 copy when k = 1, else on 2 copies in a row (the best may wrap between copies).
const cells = k === 1 ? n : 2 * n;
let cur = 0, best2 = -Infinity;
for (let i = 0; i < cells; i++) {
  const x = v[i % n];
  cur = cur > 0 ? cur + x : x;
  if (cur > best2) best2 = cur;
}
// The answer can reach 10^18, beyond 2^53, so the last step uses BigInt.
let ans = BigInt(best2);
if (k >= 2 && total > 0) ans += BigInt(k - 2) * BigInt(total);
process.stdout.write(ans.toString() + "\n");
