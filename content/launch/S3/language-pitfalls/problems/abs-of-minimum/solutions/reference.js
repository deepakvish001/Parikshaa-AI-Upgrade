// Every 32-bit value and its absolute value are exact as plain numbers (far below 2^53).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let bestI = 0;
let best = 0;
let bestAbs = -1;
for (let i = 0; i < n; i++) {
  const x = data[1 + i];
  const a = Math.abs(x);
  if (a > bestAbs) {
    bestI = i + 1;
    best = x;
    bestAbs = a;
  }
}
process.stdout.write(bestI + " " + best + " " + bestAbs + "\n");
