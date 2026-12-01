const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]), t = Number(data[2]);
// Average >= t is the same as total >= t * k, with no division. The totals stay under 2 * 10^14,
// inside the exact range of a JavaScript number (2^53).
const need = t * k;
const r = new Array(n);
for (let i = 0; i < n; i++) r[i] = Number(data[3 + i]);
let total = 0;
for (let i = 0; i < k; i++) total += r[i];
let heavy = total >= need ? 1 : 0;
// Slide: reading i comes in, reading i - k leaves (0-based). The last window ends at i = n - 1.
for (let i = k; i < n; i++) {
  total += r[i] - r[i - k];
  if (total >= need) heavy++;
}
process.stdout.write(heavy + "\n");
