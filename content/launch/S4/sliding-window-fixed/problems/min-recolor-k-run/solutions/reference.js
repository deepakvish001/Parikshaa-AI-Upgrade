const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
// Count the white planks in the first window, planks 0 .. k - 1 (0-based).
let w = 0;
for (let i = 0; i < k; i++) if (s[i] === "W") w++;
let best = w;
// Slide: plank i comes in, plank i - k goes out. The window is now i - k + 1 .. i.
for (let i = k; i < n; i++) {
  w += (s[i] === "W" ? 1 : 0) - (s[i - k] === "W" ? 1 : 0);
  if (w < best) best = w;
}
process.stdout.write(best + "\n");
