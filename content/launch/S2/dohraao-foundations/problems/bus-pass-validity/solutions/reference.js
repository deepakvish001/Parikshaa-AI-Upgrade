const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function isLeap(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function daysInMonth(m, y) {
  if (m === 2 && isLeap(y)) return 29;
  return DAYS[m];
}

// yearStart[k] = days before 1 January of year 2000 + k.
const yearStart = new Array(101).fill(0);
for (let k = 1; k <= 100; k++) yearStart[k] = yearStart[k - 1] + (isLeap(2000 + k - 1) ? 366 : 365);

// The position of a date counted from 1 January 2000, which is day 1.
function dayNumber(d, m, y) {
  let total = yearStart[y - 2000];
  for (let month = 1; month < m; month++) total += daysInMonth(month, y);
  return total + d;
}

// "DD-MM-YYYY" -> [day, month, year], cut by fixed positions.
function parseDate(text) {
  return [Number(text.slice(0, 2)), Number(text.slice(3, 5)), Number(text.slice(6, 10))];
}

function main() {
  const t = Number(data[0]);
  const out = [];
  for (let k = 0; k < t; k++) {
    const [d1, m1, y1] = parseDate(data[1 + 2 * k]);
    const [d2, m2, y2] = parseDate(data[2 + 2 * k]);
    const gap = dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1);
    out.push(gap <= 30 ? "VALID" : "EXPIRED");
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
