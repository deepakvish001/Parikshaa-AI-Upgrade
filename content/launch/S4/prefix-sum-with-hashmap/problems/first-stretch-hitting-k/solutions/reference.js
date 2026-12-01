const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
// Every prefix is at most 2 * 10^14 in size and |k| <= 10^15, so pre - k stays far below 2^53:
// plain Numbers are exact.
// last.get(v) = the LAST day index d (0..r-1) with pre[d] == v; pre[0] = 0 belongs to day 0
const last = new Map();
last.set(0, 0);
let pre = 0;
let answer = "-1";
for (let r = 1; r <= n; r++) {
  pre += Number(data[1 + r]);
  const d = last.get(pre - k);
  if (d !== undefined) {
    answer = `${d + 1} ${r}`;
    break;
  }
  last.set(pre, r); // store AFTER the lookup, so a stretch is never empty
}
process.stdout.write(answer + "\n");
