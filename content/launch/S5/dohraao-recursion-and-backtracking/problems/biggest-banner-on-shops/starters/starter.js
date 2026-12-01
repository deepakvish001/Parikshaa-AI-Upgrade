const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let h = [];
let w = [];

// Return the biggest banner area over shops lo..hi: (lowest awning) * (total width).
// Areas reach 10^18, past 2^53: use BigInt for them.
function bestArea(lo, hi) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
const n = Number(data[0]);
for (let i = 0; i < n; i++) w.push(Number(data[1 + i]));
for (let i = 0; i < n; i++) h.push(Number(data[1 + n + i]));
process.stdout.write(bestArea(0, n - 1).toString() + "\n");
