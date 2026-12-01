const data = require("fs").readFileSync(0, "utf8").split("\n");

// Return the whole output as one string: the length of every line, one per line,
// then the longest line itself (the first one on a tie). End every line with "\n".
// A line can be empty, and spaces count as characters.
function buildReport(lines) {
  // TODO: your code here
  return "";
}

const n = Number(data[0]);
const lines = [];
for (let k = 0; k < n; k++) {
  const s = 1 + k < data.length ? data[1 + k] : "";
  lines.push(s.replace(/\r$/, ""));
}
process.stdout.write(buildReport(lines));
