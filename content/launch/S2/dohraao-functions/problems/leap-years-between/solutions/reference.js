const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Check 400 first, then 100, then 4. The order matters.
function isLeap(y) {
  if (y % 400 === 0) return true;
  if (y % 100 === 0) return false;
  return y % 4 === 0;
}

function countLeapYears(y1, y2) {
  let count = 0;
  for (let y = y1; y <= y2; y++) {
    if (isLeap(y)) count++;
  }
  return count;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const y1 = Number(data[pos]), y2 = Number(data[pos + 1]);
  pos += 2;
  out.push(String(countLeapYears(y1, y2)));
}
process.stdout.write(out.join("\n") + "\n");
