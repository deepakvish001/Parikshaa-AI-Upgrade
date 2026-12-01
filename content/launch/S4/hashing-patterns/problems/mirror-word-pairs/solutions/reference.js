const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const seen = new Map();   // word -> how many earlier slips hold exactly this word
let pairs = 0;   // at most about 2 * 10^10, far below 2^53, so a Number is exact
for (let j = 1; j <= n; j++) {
  const w = data[j];
  const r = w.split("").reverse().join("");
  // Count first, then add slip j, so a palindrome never pairs with itself.
  pairs += seen.get(r) || 0;
  seen.set(w, (seen.get(w) || 0) + 1);
}
process.stdout.write(pairs + "\n");
