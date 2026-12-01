const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), L = Number(data[1]), R = Number(data[2]);
// run_r: run of prices <= R ending here; run_l: run of prices < L ending here.
// The count stays under 2 * 10^10, exact in a JavaScript number (below 2^53).
let runR = 0, runL = 0, count = 0;
for (let i = 0; i < n; i++) {
  const x = Number(data[3 + i]);
  runR = x <= R ? runR + 1 : 0;
  runL = x < L ? runL + 1 : 0;
  count += runR - runL;
}
process.stdout.write(count + "\n");
