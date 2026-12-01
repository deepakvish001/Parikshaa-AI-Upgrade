const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// The window s[left..right] holds at most 1 missed day ('0').
// Striking out 1 day of the window leaves right - left practice days in a row.
let best = 0, zeros = 0, left = 0;
for (let right = 0; right < n; right++) {
  if (s[right] === "0") zeros++;
  while (zeros > 1) {
    if (s[left] === "0") zeros--;
    left++;
  }
  if (right - left > best) best = right - left;
}
process.stdout.write(best + "\n");
