const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Kadane for the smallest total: cur = smallest total of a stretch ending today. Totals stay
// above -2 * 10^14, inside the exact range of a JavaScript number (2^53).
let cur = Number(data[1]);
let worst = cur;
for (let i = 1; i < n; i++) {
  const x = Number(data[1 + i]);
  if (cur > 0) {
    cur = x; // a profit so far only softens the loss: start fresh
  } else {
    cur += x; // carry the earlier days
  }
  if (cur < worst) worst = cur;
}
process.stdout.write(worst + "\n");
