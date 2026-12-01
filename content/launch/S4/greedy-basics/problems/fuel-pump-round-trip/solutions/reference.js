const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Pump i (1-based) gives data[i] litres; the road after it uses data[n + i].
// tank and total stay under 2 * 10^14 in size, exact in a JavaScript number (2^53).
let start = 1, tank = 0, total = 0;
for (let i = 1; i <= n; i++) {
  const d = Number(data[i]) - Number(data[n + i]);
  total += d;
  tank += d;
  if (tank < 0) {
    start = i + 1;
    tank = 0;
  }
}
process.stdout.write((total >= 0 ? start : -1) + "\n");
