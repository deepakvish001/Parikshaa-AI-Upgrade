const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// n <= 10^12 and every answer is below 3 * 10^13, far under 2^53, so plain Numbers are exact.
const q = data[0];
const out = [];
for (let i = 1; i <= q; i++) {
  const n = data[i];
  let s = Math.floor(Math.sqrt(n));
  while (s > 0 && s * s > n) s--;
  while ((s + 1) * (s + 1) <= n) s++;
  let half = 0;
  for (let k = 1; k <= s; k++) half += Math.floor(n / k);
  out.push(2 * half - s * s);
}
process.stdout.write(out.join("\n") + "\n");
