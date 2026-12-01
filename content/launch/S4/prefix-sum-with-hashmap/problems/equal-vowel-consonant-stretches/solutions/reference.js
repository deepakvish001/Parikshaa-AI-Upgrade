const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const s = data[1];
// count.get(b) = how many prefixes so far have balance b (vowels minus consonants);
// the empty prefix has balance 0. The total stays under 2 * 10^10, exact in a number.
const count = new Map();
count.set(0, 1);
let bal = 0;
let total = 0;
for (let i = 0; i < n; i++) {
  const ch = s[i];
  bal += "aeiou".includes(ch) ? 1 : -1;
  const c = count.get(bal) || 0;
  total += c; // each earlier equal balance starts 1 smooth chunk ending at i
  count.set(bal, c + 1);
}
process.stdout.write(total + "\n");
