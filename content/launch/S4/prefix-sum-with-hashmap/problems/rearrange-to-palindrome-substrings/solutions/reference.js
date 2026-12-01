const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
// seen: mask -> how many prefixes so far had it; the empty prefix has mask 0.
const seen = new Map();
seen.set(0, 1);
let mask = 0;
let total = 0;   // up to about 2 * 10^10: still exact in a double (below 2^53)
for (let i = 0; i < n; i++) {
  mask ^= 1 << (s.charCodeAt(i) - 97);
  const same = seen.get(mask) || 0;
  let oneOdd = 0;
  for (let b = 0; b < 26; b++) oneOdd += seen.get(mask ^ (1 << b)) || 0;
  total += same + oneOdd;
  seen.set(mask, same + 1);
}
console.log(String(total));
