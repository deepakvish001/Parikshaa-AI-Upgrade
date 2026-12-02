const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// CUM[m] = days in the months before month m of a year that is not leap
const CUM = [0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
// Day numbers stay below 4 * 10^11, far under 2^53, so plain Numbers are exact.
function dayNumber(d, m, y) {
  const p = y - 1;
  let n = 365 * p + Math.floor(p / 4) - Math.floor(p / 100) + Math.floor(p / 400) + CUM[m] + d;
  if (m > 2 && isLeap(y)) n += 1;
  return n;
}
let pos = 0;
const q = data[pos++];
const out = [];
for (let k = 0; k < q; k++) {
  const d1 = data[pos++], m1 = data[pos++], y1 = data[pos++];
  const d2 = data[pos++], m2 = data[pos++], y2 = data[pos++];
  out.push(Math.abs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1)));
}
process.stdout.write(out.join("\n") + "\n");
