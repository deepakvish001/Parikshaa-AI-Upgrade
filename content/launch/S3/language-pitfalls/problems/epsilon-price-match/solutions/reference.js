// Prices become whole paise from the text. The count is at most 4999950000, below 2^53,
// so a plain number stays exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
function paise(s) {
  const dot = s.indexOf(".");
  if (dot < 0) return Number(s) * 100;
  const frac = (s.slice(dot + 1) + "0").slice(0, 2);
  return Number(s.slice(0, dot)) * 100 + Number(frac);
}
const LIM = 1000000;
const n = Number(data[0]);
const target = paise(data[1]);
const cnt = new Int32Array(LIM);
let ans = 0;
for (let i = 0; i < n; i++) {
  const x = paise(data[2 + i]);
  const need = target - x;
  if (need > 0 && need < LIM) ans += cnt[need];
  cnt[x]++;
}
process.stdout.write(ans + "\n");
