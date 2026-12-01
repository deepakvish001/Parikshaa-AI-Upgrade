const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const c = new Array(n);
for (let i = 0; i < n; i++) c[i] = Number(data[2 + i]);
// A total stays under 2 * 10^14, inside the exact range of a JavaScript number (2^53).
let total = 0;
for (let i = 0; i < k; i++) total += c[i];
let best = total;
let start = 1;
// Slide right: index i comes in, index i - k goes out.
for (let i = k; i < n; i++) {
  total += c[i] - c[i - k];
  if (total < best) { // strictly smaller: on a tie the earlier start stays
    best = total;
    start = i - k + 2;
  }
}
process.stdout.write(best + " " + start + "\n");
