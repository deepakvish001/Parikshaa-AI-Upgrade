const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Return the capital first letter of every word in name, joined by dots, like "R.K.S".
// Words can be separated by more than one space, and the line can start with spaces.
function initialsOf(name) {
  // TODO: your code here
  return "";
}

const t = Number(lines[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(initialsOf(lines[1 + k].replace(/\r$/, "")));
}
process.stdout.write(out.join("\n") + "\n");
