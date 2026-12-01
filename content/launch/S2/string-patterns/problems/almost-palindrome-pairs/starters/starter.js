const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// Return the smallest number of single-letter changes that make w a palindrome.
function countChanges(w) {
  // TODO: your code here
  return 0;
}

// Return the smallest palindrome in dictionary order that you can get from w
// with exactly countChanges(w) changes.
function fixWord(w) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + k];
  out.push(countChanges(w) + " " + fixWord(w));
}
process.stdout.write(out.join("\n") + "\n");
