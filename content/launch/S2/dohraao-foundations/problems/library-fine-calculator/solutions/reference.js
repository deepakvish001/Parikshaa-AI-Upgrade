const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const FREE_DAYS = 14;
const CHEAP_DAYS = 16; // late days 1..16 are days 15..30 of the loan, at 2 rupees
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function isLeap(y) {
  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
}

// "DD-MM-YYYY" -> the number of days from 01-01-2000 to this date.
function dayNumber(text) {
  const dd = Number(text.slice(0, 2)), mm = Number(text.slice(3, 5)), yyyy = Number(text.slice(6, 10));
  let days = 0;
  for (let y = 2000; y < yyyy; y++) days += isLeap(y) ? 366 : 365;
  for (let m = 1; m < mm; m++) {
    days += MONTH_DAYS[m - 1];
    if (m === 2 && isLeap(yyyy)) days += 1;
  }
  return days + dd - 1;
}

function fineFor(borrowed) {
  const late = borrowed - FREE_DAYS;
  if (late <= 0) return 0;
  const cheap = Math.min(late, CHEAP_DAYS);
  return 2 * cheap + 5 * (late - cheap);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const borrowed = dayNumber(data[2 + 2 * k]) - dayNumber(data[1 + 2 * k]);
  out.push(String(fineFor(borrowed)));
}
process.stdout.write(out.join("\n") + "\n");
