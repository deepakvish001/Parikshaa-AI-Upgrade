const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], x = data[1];
// Every code is below 2^30, so the XOR of codes stays below 2^30 and fits the 32-bit ^ of JavaScript.
// The count can reach about 2 * 10^10: a plain Number holds that exactly.
const seen = new Map();   // prefix XOR -> how many prefixes so far have it
seen.set(0, 1);
let pre = 0, ans = 0;
for (let i = 0; i < n; i++) {
  pre ^= data[2 + i];
  const need = pre ^ x;
  ans += seen.get(need) || 0;
  seen.set(pre, (seen.get(pre) || 0) + 1);
}
process.stdout.write(ans + "\n");
