const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], x = data[1];
// Codes are below 2^30, so ^ on Numbers (32-bit) is exact. pairs stays below 2^53.
const cnt = new Map();   // code -> how many badges so far carry it
let pairs = 0;
for (let i = 0; i < n; i++) {
  const v = data[2 + i];
  pairs += cnt.get(v ^ x) || 0;
  cnt.set(v, (cnt.get(v) || 0) + 1);
}
process.stdout.write(pairs + "\n");
