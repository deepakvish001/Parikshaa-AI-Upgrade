const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return all the values as one string, joined by ", " (a comma and a space).
// Nothing comes after the last value. Example: [12, -5, 0] gives "12, -5, 0".
function joinWithCommas(values) {
  // TODO: your code here
  return "";
}

const n = Number(data[0]);
const values = [];
for (let i = 0; i < n; i++) values.push(Number(data[1 + i]));
process.stdout.write(joinWithCommas(values) + "\n");
