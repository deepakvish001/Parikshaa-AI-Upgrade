const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// A digit sum is at most 1 + 9 * 9 = 82, so a plain array of 83 slots works as the map.
// best[s] = the largest value seen so far with digit sum s, or 0 for none yet.
const best = new Array(83).fill(0);
let ans = -1;   // a pair is at most 4 * 10^9, exact as a Number
for (let i = 1; i <= n; i++) {
  const t = data[i];
  const x = Number(t);
  let s = 0;
  for (let c = 0; c < t.length; c++) s += t.charCodeAt(c) - 48;
  if (best[s] > 0 && best[s] + x > ans) ans = best[s] + x;
  if (x > best[s]) best[s] = x;
}
process.stdout.write(ans + "\n");
