const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// Every total is at most about 2 * 10^14 in size, below 2^53, so plain numbers are exact.
let total = 0;
let cur = data[1], worst = data[1];
for (let i = 1; i <= n; i++) total += data[i];
for (let i = 2; i <= n; i++) {
  cur = Math.min(data[i], cur + data[i]);
  worst = Math.min(worst, cur);
}
const ans = worst < 0 ? total - 2 * worst : total;
process.stdout.write(ans + "\n");
