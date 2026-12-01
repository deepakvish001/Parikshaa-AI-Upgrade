const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
// The window is days l..r (0-based); zeros counts the absent days inside it.
let best = 0, zeros = 0, l = 0;
for (let r = 0; r < n; r++) {
  if (s[r] === "0") zeros++; // grow: day r joins on the right
  while (zeros > k) { // too many absent days: the leftmost day leaves
    if (s[l] === "0") zeros--;
    l++;
  }
  if (r - l + 1 > best) best = r - l + 1;
}
process.stdout.write(best + "\n");
