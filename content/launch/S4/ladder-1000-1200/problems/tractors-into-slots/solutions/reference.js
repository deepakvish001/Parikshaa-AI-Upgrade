const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const x = new Array(n);
for (let i = 0; i < n; i++) x[i] = Number(data[1 + i]);
x.sort((a, b) => a - b); // numbers, not text
// The k-th smallest position is driven to slot k. The total stays under about 2 * 10^14,
// inside the exact range of a JavaScript number (2^53).
let total = 0;
for (let i = 0; i < n; i++) total += Math.abs(x[i] - (i + 1));
process.stdout.write(total + "\n");
