const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
// Totals stay within 2 * 10^14 in size, far under 2^53, so plain numbers are exact here.
// best[i] = max(T[1], ..., T[i]); T[0] = 0 is not a day, so it never enters the max.
const best = new Array(n + 1);
let total = 0;
for (let i = 1; i <= n; i++) {
  total += data[1 + i];
  best[i] = i === 1 ? total : Math.max(best[i - 1], total);
}
const out = [];
for (let j = 0; j < q; j++) out.push(best[data[2 + n + j]]);
process.stdout.write(out.join("\n") + "\n");
