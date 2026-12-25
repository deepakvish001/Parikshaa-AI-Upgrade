const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// days are BigInt values. Return an array: the monitor on duty on each day, 0 on a Sunday.
function dutyStudents(n, w, days) {
  const result = [];
  for (const day of days) {
    const sundays = (day + w - 1n) / 7n;
    let monitor = 0n;
    if ((day + w - 1n) % 7n !== 0n) monitor = BigInt((Number(day - sundays - 1n) % Number(n)) + 1);
    result.push(monitor);
  }
  return result;
}

const n = BigInt(data[0]);
const w = BigInt(data[1]);
const q = Number(data[2]);
console.log(dutyStudents(n, w, data.slice(3, 3 + q).map(BigInt)).join(" "));
