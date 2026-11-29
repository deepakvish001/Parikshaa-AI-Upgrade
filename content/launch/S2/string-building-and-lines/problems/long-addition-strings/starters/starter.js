const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w !== "");

// Return the sum of a and b, two non-negative numbers given as digit strings
// (up to 10^5 digits, maybe with leading zeros), with no leading zeros ("0" for zero).
// Add digit by digit from the right with a carry; do not turn them into numbers.
function addStrings(a, b) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(addStrings(data[1 + 2 * k], data[2 + 2 * k]));
}
process.stdout.write(out.join("\n") + "\n");
