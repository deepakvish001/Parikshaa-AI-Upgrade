const lines = require("fs").readFileSync(0, "utf8").split("\n");

// line is one whole line of words separated by single spaces, like "room b12 has 4 beds".
// Return the sum of the words that are numbers (every character a digit), as a BigInt.
// "b12" and "12b" are words, not numbers. A line with no numbers gives 0n.
// The sum can pass 2^53, where a plain Number stops being exact: use BigInt(w).
function lineTotal(line) {
  // TODO: your code here
  return -1n;
}

const t = Number(lines[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(lineTotal(lines[1 + k].replace(/\r$/, "")).toString());
process.stdout.write(out.join("\n") + "\n");
