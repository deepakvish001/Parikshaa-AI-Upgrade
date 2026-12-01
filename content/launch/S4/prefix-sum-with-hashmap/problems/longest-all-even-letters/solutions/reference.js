const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
// first: mask -> the first index where the prefix had it; -1 stands for the empty prefix.
const first = new Map();
first.set(0, -1);
let mask = 0, best = 0;
for (let i = 0; i < n; i++) {
  mask ^= 1 << (s.charCodeAt(i) - 97);
  const start = first.get(mask);
  if (start !== undefined) {
    if (i - start > best) best = i - start;
  } else {
    first.set(mask, i);
  }
}
console.log(best);
