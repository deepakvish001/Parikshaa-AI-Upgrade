const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
// Prefix sums stay within 10^14 + 10^14 in size and the answer within about 5 * 10^9, both far
// below 2^53, so plain Numbers are exact here. No BigInt needed.
const seen = new Map([[0, 1]]);
let pre = 0, ans = 0;
for (let r = 0; r < n; r++) {
  pre += Number(data[2 + r]);
  ans += seen.get(pre - k) || 0;
  seen.set(pre, (seen.get(pre) || 0) + 1);
}
process.stdout.write(`${ans}\n`);
