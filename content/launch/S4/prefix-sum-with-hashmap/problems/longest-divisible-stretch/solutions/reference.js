const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const k = data[1];
// Every prefix is at most 2 * 10^14 in size, far below 2^53, so plain Numbers are exact.
// first.get(m) = the FIRST prefix index d with pre[d] mod k == m; pre[0] = 0 gives {0: 0}
const first = new Map();
first.set(0, 0);
let pre = 0;
let best = 0;
for (let i = 1; i <= n; i++) {
  pre += data[1 + i];
  const rem = ((pre % k) + k) % k; // JS % can be negative: shift it into 0..k-1
  const j = first.get(rem);
  if (j === undefined) first.set(rem, i);
  else if (i - j > best) best = i - j;
}
process.stdout.write(best + "\n");
