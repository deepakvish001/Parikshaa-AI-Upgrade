// Every value stays below 1.1 * 10^9, far under 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const CYCLE = 146097;
const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const monthLen = (m, y) => (m === 2 && isLeap(y) ? 29 : MONTH[m]);
const yearLen = (y) => (isLeap(y) ? 366 : 365);
const fl = Math.floor;
const daysBeforeYear = (y) => {
  const p = y - 1;
  return 365 * (y - 1900) + (fl(p / 4) - fl(p / 100) + fl(p / 400)) - (fl(1899 / 4) - fl(1899 / 100) + fl(1899 / 400));
};
const q = data[0];
const out = [];
let pos = 1;
for (let t = 0; t < q; t++) {
  const day = data[pos], mon = data[pos + 1], d = data[pos + 3];
  let y = data[pos + 2];
  pos += 4;
  let off = day - 1;
  for (let m = 1; m < mon; m++) off += monthLen(m, y);
  const wd = (daysBeforeYear(y) + off + d) % 7;
  let rest = off + d;
  y += 400 * fl(rest / CYCLE);
  rest %= CYCLE;
  while (rest >= yearLen(y)) {
    rest -= yearLen(y);
    y++;
  }
  let m = 1;
  while (rest >= monthLen(m, y)) {
    rest -= monthLen(m, y);
    m++;
  }
  out.push(`${rest + 1} ${m} ${y} ${NAMES[wd]}`);
}
process.stdout.write(out.join("\n") + "\n");
