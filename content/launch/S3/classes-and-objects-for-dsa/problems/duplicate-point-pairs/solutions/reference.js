// The answer is at most about 2 * 10^10, below 2^53, so a Number holds it exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const pts = [];
for (let i = 0; i < n; i++) pts.push([Number(data[1 + 2 * i]), Number(data[2 + 2 * i])]);
pts.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
let pairs = 0;
let start = 0;
for (let i = 1; i <= n; i++) {
  // Compare the fields: a[0] === b[0], never a === b, which asks "same array?".
  if (i === n || pts[i][0] !== pts[start][0] || pts[i][1] !== pts[start][1]) {
    const f = i - start;
    pairs += (f * (f - 1)) / 2;
    start = i;
  }
}
process.stdout.write(pairs + "\n");
