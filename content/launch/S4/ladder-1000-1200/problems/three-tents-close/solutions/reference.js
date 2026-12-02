const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const d = Number(data[1]);
const x = new Array(n);
for (let i = 0; i < n; i++) x[i] = Number(data[2 + i]);
// The answer reaches about 1.34 * 10^15, still exact as a JavaScript number (2^53 is about 9 * 10^15).
let l = 0;
let ans = 0;
for (let r = 0; r < n; r++) {
  while (x[r] - x[l] > d) l++;
  const m = r - l;
  ans += (m * (m - 1)) / 2;
}
process.stdout.write(String(ans) + "\n");
