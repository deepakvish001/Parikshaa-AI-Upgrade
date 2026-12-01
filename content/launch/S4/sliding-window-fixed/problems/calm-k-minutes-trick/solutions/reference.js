const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const c = new Array(n), t = new Array(n);
for (let i = 0; i < n; i++) c[i] = Number(data[2 + i]);
for (let i = 0; i < n; i++) t[i] = Number(data[2 + n + i]);
// Totals stay under 2 * 10^14, inside the exact range of a JavaScript number (2^53).
let base = 0;
for (let i = 0; i < n; i++) if (t[i] === 0) base += c[i];
// win = rescued customers in the window of minutes i - k + 1 .. i (0-based).
let win = 0;
for (let i = 0; i < k; i++) win += c[i] * t[i];
let best = win;
for (let i = k; i < n; i++) {
  // Slide by 1: minute i comes in, minute i - k goes out.
  win += c[i] * t[i] - c[i - k] * t[i - k];
  if (win > best) best = win;
}
process.stdout.write(String(base + best) + "\n");
