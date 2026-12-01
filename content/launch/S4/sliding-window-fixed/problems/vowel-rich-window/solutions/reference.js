const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const s = data[0], k = Number(data[1]);
const n = s.length;
// y is not a vowel here.
const isv = (c) => (c === "a" || c === "e" || c === "i" || c === "o" || c === "u" ? 1 : 0);
let cnt = 0;
for (let i = 0; i < k; i++) cnt += isv(s[i]);
let best = cnt, start = 1;
// Slide: letter i comes in, letter i - k leaves (0-based). The piece now starts at i - k + 2.
for (let i = k; i < n; i++) {
  cnt += isv(s[i]) - isv(s[i - k]);
  if (cnt > best) { // strictly more: on a tie the earlier start stays
    best = cnt;
    start = i - k + 2;
  }
}
process.stdout.write(best + " " + start + "\n");
