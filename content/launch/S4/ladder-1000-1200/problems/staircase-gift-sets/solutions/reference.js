const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// b can be 10^15 and totals stay under 2 * 10^14 + 10^9: all exact as JavaScript numbers (2^53).
const b = Number(data[1]);
const p = new Array(n);
for (let i = 0; i < n; i++) p[i] = Number(data[2 + i]);
let l = 0, best = 0, total = 0;
for (let r = 0; r < n; r++) {
  if (r > 0 && p[r] < p[r - 1]) { // the price drops: start again at r
    l = r;
    total = 0;
  }
  total += p[r];
  while (total > b) {
    total -= p[l];
    l++;
  }
  if (r - l + 1 > best) best = r - l + 1;
}
process.stdout.write(best + "\n");
