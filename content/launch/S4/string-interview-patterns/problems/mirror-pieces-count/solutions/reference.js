const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
let total = 0;   // at most 12502500, far below 2^53
for (let c = 0; c < 2 * n - 1; c++) {
  const lo = Math.floor(c / 2), hi = lo + (c % 2);   // a letter middle (lo == hi) or a gap middle
  let k = 0;
  while (lo - k >= 0 && hi + k < n && s.charCodeAt(lo - k) === s.charCodeAt(hi + k)) k++;
  total += k;
}
process.stdout.write(total + "\n");
