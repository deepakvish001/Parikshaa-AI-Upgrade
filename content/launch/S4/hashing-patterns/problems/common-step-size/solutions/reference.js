const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const cnt = new Map();   // change -> how many neighbour pairs have it
for (let i = 1; i < n; i++) {
  const d = data[i + 1] - data[i];   // balances are b[1..n] at data[1..n]
  cnt.set(d, (cnt.get(d) || 0) + 1);
}
let best = 0, bestCnt = 0;
for (const [d, c] of cnt) {
  if (c > bestCnt || (c === bestCnt && d < best)) { best = d; bestCnt = c; }
}
process.stdout.write(best + " " + bestCnt + "\n");
