const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// Totals stay under 2 * 10^14, inside the exact range of a JavaScript number (2^53).
let front = 0, back = 0;
let fsum = 0, bsum = 0, best = 0;
while (true) {
  if (fsum === bsum) best = fsum;
  if (front + back === n) break; // every box is taken: the teams have met
  if (fsum <= bsum) {
    fsum += a[front];
    front++;
  } else {
    back++;
    bsum += a[n - back];
  }
}
process.stdout.write(best + "\n");
