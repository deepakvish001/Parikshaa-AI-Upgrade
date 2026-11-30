const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// s is pairs of a small letter and a number of 1 or 2 digits, like "r3g12".
// Return the long word: each letter written as many times as its number says.
function expandWord(s) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(expandWord(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
