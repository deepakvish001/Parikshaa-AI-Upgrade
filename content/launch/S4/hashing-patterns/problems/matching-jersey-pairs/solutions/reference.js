const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// cnt.get(x) = how many earlier students wear number x. The answer stays under 2 * 10^10,
// far inside the exact range of a JavaScript number (2^53).
const cnt = new Map();
let pairs = 0;
for (let j = 1; j <= n; j++) {
  const x = Number(data[j]);
  const c = cnt.get(x) || 0;
  pairs += c; // count first ...
  cnt.set(x, c + 1); // ... then add
}
process.stdout.write(pairs + "\n");
