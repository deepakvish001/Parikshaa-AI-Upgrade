const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), s = data[1];
// Keys reach about 8 * 10^10 and the count about 7 * 10^9, both below 2^53, so plain Numbers are exact.
const W = 2 * n + 1;
const seen = new Map([[0, 1]]);   // packed (ca - cb, cb - cc) of a prefix -> how many prefixes had it
let ca = 0, cb = 0, cc = 0, ans = 0;
for (let i = 0; i < n; i++) {
  const ch = s[i];
  if (ch === "a") ca++;
  else if (ch === "b") cb++;
  else cc++;
  const key = (ca - cb) * W + (cb - cc);
  const before = seen.get(key) || 0;
  ans += before;
  seen.set(key, before + 1);
}
console.log(String(ans));
