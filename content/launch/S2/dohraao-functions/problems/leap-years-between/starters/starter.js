const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if y is a leap year (rules: 400, then 100, then 4).
function isLeap(y) {
  // TODO: your code here
  return false;
}

// Return how many years from y1 to y2 (both included) are leap years. Tip: use isLeap.
function countLeapYears(y1, y2) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const y1 = Number(data[1 + 2 * k]), y2 = Number(data[2 + 2 * k]);
  out.push(String(countLeapYears(y1, y2)));
}
process.stdout.write(out.join("\n") + "\n");
