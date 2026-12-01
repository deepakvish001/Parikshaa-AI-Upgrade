// Split on any run of whitespace and drop the empty pieces that blank lines leave.
// |sum| <= 2 * 10^14 < 2^53, so plain numbers add up exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let total = 0;
let best = data[1];
let bestPos = 1;
for (let i = 1; i <= n; i++) {
  total += data[i];
  if (data[i] > best) {
    best = data[i];
    bestPos = i;
  }
}
process.stdout.write(total + "\n" + best + " " + bestPos + "\n");
