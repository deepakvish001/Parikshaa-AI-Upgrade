const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const k = data[1];
// Every prefix is at most 2 * 10^14 in size and the answer at most about 2 * 10^10, both far below
// 2^53, so plain Numbers are exact.
// cnt.get(m) = how many earlier prefixes have remainder m; pre[0] = 0 has remainder 0
const cnt = new Map();
cnt.set(0, 1);
let pre = 0;
let ans = 0;
for (let i = 1; i <= n; i++) {
  pre += data[1 + i];
  const rem = ((pre % k) + k) % k; // JS % can be negative: shift it into 0..k-1
  const c = cnt.get(rem) || 0;
  ans += c;
  cnt.set(rem, c + 1);
}
process.stdout.write(ans + "\n");
