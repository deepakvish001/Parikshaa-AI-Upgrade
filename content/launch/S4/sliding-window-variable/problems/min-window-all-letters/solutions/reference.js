const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = data[0], p = data[1];
const n = t.length;
// need[x] = how many more copies of letter x the window still needs (below 0: extra copies)
const need = new Int32Array(128);
for (let i = 0; i < p.length; i++) need[p.charCodeAt(i)]++;
let missing = p.length, bestLen = n + 1, bestL = 0, l = 0;
for (let r = 0; r < n; r++) {
  const x = t.charCodeAt(r);
  if (need[x] > 0) missing--;
  need[x]--;
  while (missing === 0) {
    if (r - l + 1 < bestLen) {
      bestLen = r - l + 1;
      bestL = l;
    }
    const y = t.charCodeAt(l);
    need[y]++;
    if (need[y] > 0) missing++;
    l++;
  }
}
process.stdout.write((bestLen > n ? "NONE" : t.slice(bestL, bestL + bestLen)) + "\n");
