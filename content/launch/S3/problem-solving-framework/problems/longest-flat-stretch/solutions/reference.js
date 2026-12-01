// One pass; i === n closes the last stretch; strict > keeps the earliest on a tie.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const h = new Int32Array(n);
for (let i = 0; i < n; i++) h[i] = Number(data[1 + i]);
let bestLen = 0, bestStart = 0, runStart = 0;
for (let i = 1; i <= n; i++) {
  if (i === n || h[i] !== h[i - 1]) {
    const runLen = i - runStart;
    if (runLen > bestLen) {
      bestLen = runLen;
      bestStart = runStart;
    }
    runStart = i;
  }
}
process.stdout.write(bestLen + " " + (bestStart + 1) + "\n");
