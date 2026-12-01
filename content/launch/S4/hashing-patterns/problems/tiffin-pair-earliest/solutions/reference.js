const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), t = Number(data[1]);
// first.get(v) = the first (smallest) 1-based position where weight v was seen.
// Weights and T stay under 2^53, so plain numbers are exact keys.
const first = new Map();
let ans = "-1";
for (let j = 1; j <= n; j++) {
  const x = Number(data[1 + j]);
  const need = t - x;
  // Look before storing x, so a tiffin never pairs with itself.
  if (first.has(need)) {
    ans = first.get(need) + " " + j;
    break;
  }
  // Keep only the first position of each weight.
  if (!first.has(x)) first.set(x, j);
}
process.stdout.write(ans + "\n");
