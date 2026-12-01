const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
// The totals stay under 2 * 10^14, inside the exact range of a JavaScript number (2^53).
const d = new Array(n);
for (let i = 0; i < n; i++) d[i] = Number(data[2 + i]);
let total = 0;
for (let i = 0; i < k; i++) total += d[i];
const out = [total];
// Slide: day i comes in, day i - k leaves (0-based). The last window ends at i = n - 1.
for (let i = k; i < n; i++) {
  total += d[i] - d[i - k];
  out.push(total);
}
process.stdout.write(out.join(" ") + "\n");
