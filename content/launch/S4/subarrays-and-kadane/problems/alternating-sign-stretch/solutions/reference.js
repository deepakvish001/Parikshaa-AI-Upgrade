const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// Every score is below 2^53 in size (at most 2 * 10^14), so a plain Number holds it exactly.
// plus / minus = best score of a block that ends at card i, with a + / - on card i
let plus = data[1], minus = -Infinity, best = data[1];
for (let i = 1; i < n; i++) {
  const x = data[1 + i];
  const newPlus = x + Math.max(minus, 0);
  minus = plus - x;
  plus = newPlus;
  best = Math.max(best, plus, minus);
}
process.stdout.write(String(best) + "\n");
