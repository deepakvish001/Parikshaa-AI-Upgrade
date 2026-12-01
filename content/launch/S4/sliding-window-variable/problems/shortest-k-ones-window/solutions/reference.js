const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
let ones = 0, l = 0, bestLen = n + 1, bestL = 0;
// Is s[a..a+len-1] smaller than s[b..b+len-1] in dictionary order?
function smaller(a, b, len) {
  for (let i = 0; i < len; i++) {
    const x = s.charCodeAt(a + i), y = s.charCodeAt(b + i);
    if (x !== y) return x < y;
  }
  return false;
}
for (let r = 0; r < n; r++) {
  if (s[r] === "1") ones++;
  while (ones > k) {
    if (s[l] === "1") ones--;
    l++;
  }
  while (l <= r && s[l] === "0") l++;
  if (ones === k && s[r] === "1") {
    const length = r - l + 1;
    if (length < bestLen || (length === bestLen && smaller(l, bestL, length))) {
      bestLen = length;
      bestL = l;
    }
  }
}
process.stdout.write((bestLen > n ? "NONE" : s.slice(bestL, bestL + bestLen)) + "\n");
