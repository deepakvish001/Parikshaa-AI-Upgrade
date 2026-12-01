const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let p = 0;
const n = Number(data[p++]);
// Number codes of endpoints would pass 2^53, so the key is a string of the 4 normalised
// coordinates with separators.
const cnt = new Map();
let pairs = 0; // at most about 5 * 10^9, exact in a JavaScript number
for (let i = 0; i < n; i++) {
  let x1 = Number(data[p++]), y1 = Number(data[p++]), x2 = Number(data[p++]), y2 = Number(data[p++]);
  if (x2 < x1 || (x2 === x1 && y2 < y1)) {
    [x1, y1, x2, y2] = [x2, y2, x1, y1];
  }
  const key = x1 + "," + y1 + "," + x2 + "," + y2;
  const c = cnt.get(key) || 0;
  pairs += c;
  cnt.set(key, c + 1);
}
process.stdout.write(pairs + "\n");
