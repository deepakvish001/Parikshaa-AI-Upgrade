// Every sum is at most 8 * 10^4 * 10^9 = 8 * 10^13 in size, below 2^53, so plain Numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
const c = Number(data[1]);
const rowSum = new Array(r).fill(0);
const colSum = new Array(c).fill(0);
let p = 2;
for (let i = 0; i < r; i++) {
  for (let j = 0; j < c; j++) {
    const v = Number(data[p++]);
    rowSum[i] += v;
    colSum[j] += v;
  }
}
process.stdout.write(rowSum.join(" ") + "\n" + colSum.join(" ") + "\n");
