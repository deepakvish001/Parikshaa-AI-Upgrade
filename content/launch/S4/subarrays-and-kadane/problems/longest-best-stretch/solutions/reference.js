const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Kadane with lengths. Extend while the running total is >= 0; on an equal best keep the
// longer block. Totals stay under 2 * 10^14, exact in a JavaScript number (2^53).
let cur = Number(data[1]), curLen = 1;
let best = cur, bestLen = 1;
for (let i = 1; i < n; i++) {
  const x = Number(data[1 + i]);
  if (cur >= 0) {
    cur += x;
    curLen++;
  } else {
    cur = x;
    curLen = 1;
  }
  if (cur > best || (cur === best && curLen > bestLen)) {
    best = cur;
    bestLen = curLen;
  }
}
process.stdout.write(best + " " + bestLen + "\n");
