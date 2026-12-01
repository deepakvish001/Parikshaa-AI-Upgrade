const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
let bestLen = 0, bestStart = 0;
for (let c = 0; c < 2 * n - 1; c++) {
  const lo = Math.floor(c / 2), hi = lo + (c % 2);   // a letter centre (lo == hi) or a gap centre
  let k = 0;
  while (lo - k >= 0 && hi + k < n && s.charCodeAt(lo - k) === s.charCodeAt(hi + k)) k++;
  const length = lo === hi ? 2 * k - 1 : 2 * k;
  if (length > bestLen) { bestLen = length; bestStart = lo - k + 1; }
}
process.stdout.write(bestLen + "\n" + s.substr(bestStart, bestLen) + "\n");
