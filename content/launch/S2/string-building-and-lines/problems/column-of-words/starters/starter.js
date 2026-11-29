const data = require("fs").readFileSync(0, "utf8").split("\n");

// Return the whole output as one string. Let m be the most words in any line.
// Output line j (j = 1..m) has the j-th word of every line that has one, in line order,
// with single spaces between them. Words in a line can be split by many spaces.
// End every output line with "\n".
function columns(lines) {
  // TODO: your code here
  return "";
}

const n = Number(data[0]);
const lines = [];
for (let k = 0; k < n; k++) {
  const s = 1 + k < data.length ? data[1 + k] : "";
  lines.push(s.replace(/\r$/, ""));
}
process.stdout.write(columns(lines));
