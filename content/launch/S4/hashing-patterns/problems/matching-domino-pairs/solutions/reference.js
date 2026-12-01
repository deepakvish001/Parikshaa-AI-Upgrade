const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// The key is a string "smaller,larger": smaller * (10^9 + 1) + larger would pass 2^53.
const cnt = new Map();   // key -> how many tiles so far show these 2 numbers
let pairs = 0;           // at most 2 * 10^10, exact in a Number
for (let i = 0; i < n; i++) {
  const a = data[1 + 2 * i], b = data[2 + 2 * i];
  const key = a < b ? a + "," + b : b + "," + a;   // turn the tile: smaller number first
  const seen = cnt.get(key) || 0;
  pairs += seen;
  cnt.set(key, seen + 1);
}
process.stdout.write(pairs + "\n");
