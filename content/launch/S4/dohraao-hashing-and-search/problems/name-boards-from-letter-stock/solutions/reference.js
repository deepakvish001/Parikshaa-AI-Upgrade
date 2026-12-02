const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Counts reach 10^12 and need[c] * mid stays below about 2.7 * 10^13 for every mid we try,
// but the shortfall adds up to 26 such numbers, so we use BigInt to stay exact and simple.
const name = tok[0];
const have = [];
for (let c = 0; c < 26; c++) have.push(BigInt(tok[1 + c]));
const w = BigInt(tok[27]);
const need = new Array(26).fill(0n);
for (let i = 0; i < name.length; i++) need[name.charCodeAt(i) - 97] += 1n;
let total = w;
for (const x of have) total += x;
let lo = 0n, hi = total / BigInt(name.length), ans = 0n;
while (lo <= hi) {
  const mid = lo + (hi - lo) / 2n;
  let shortBy = 0n;
  for (let c = 0; c < 26; c++) {
    const want = need[c] * mid;
    if (want > have[c]) shortBy += want - have[c];
  }
  if (shortBy <= w) {
    ans = mid;
    lo = mid + 1n;
  } else {
    hi = mid - 1n;
  }
}
process.stdout.write(ans.toString() + "\n");
