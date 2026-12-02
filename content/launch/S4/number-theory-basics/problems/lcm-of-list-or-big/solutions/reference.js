const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// The lcm can reach 10^18, far past 2^53, so it is a BigInt. Each period is at most 10^9.
const LIMIT = 10n ** 18n;
function gcdBig(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}
let cur = 1n;
let big = false;
for (let i = 0; i < n; i++) {
  const x = BigInt(data[1 + i]);
  const step = x / gcdBig(cur, x);
  // lcm(cur, x) = cur * step; it passes 10^18 exactly when cur > LIMIT / step.
  if (cur > LIMIT / step) {
    big = true;
    break;
  }
  cur *= step;
}
process.stdout.write((big ? "BIG" : cur.toString()) + "\n");
