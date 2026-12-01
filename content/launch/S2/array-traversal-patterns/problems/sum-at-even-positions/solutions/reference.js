const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Positions 2, 4, 6, ... are boxes 1, 3, 5, ...: start at box 1 and jump by 2.
// The total stays below 2^53, so a normal Number is exact.
function sumAtEvenPositions(a) {
  let total = 0;
  for (let i = 1; i < a.length; i += 2) {
    total += a[i];
  }
  return total;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(sumAtEvenPositions(a)) + "\n");
