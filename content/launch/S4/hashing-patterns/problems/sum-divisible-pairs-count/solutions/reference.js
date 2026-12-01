const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
// cnt.get(r) = how many earlier players have remainder r (0 <= r < k). The answer stays under
// 2 * 10^10, inside the exact range of a JavaScript number (2^53).
const cnt = new Map();
let pairs = 0;
for (let j = 0; j < n; j++) {
  const v = Number(data[2 + j]);
  const r = ((v % k) + k) % k; // JavaScript's % can be negative too
  const need = (k - r) % k; // for r = 0 the partner is 0, not k
  pairs += cnt.get(need) || 0; // count first ...
  cnt.set(r, (cnt.get(r) || 0) + 1); // ... then add
}
process.stdout.write(pairs + "\n");
