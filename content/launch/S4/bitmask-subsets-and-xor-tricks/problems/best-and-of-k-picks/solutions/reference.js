const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);
// Every value is below 2^30, so the 32-bit bitwise operators of JavaScript are exact here.
let ans = 0;
for (let b = 29; b >= 0; b--) {
  const cand = ans | (1 << b);
  let cnt = 0;
  for (const v of a) if ((v & cand) === cand) cnt++;
  if (cnt >= k) ans = cand;
}
process.stdout.write(ans + "\n");
