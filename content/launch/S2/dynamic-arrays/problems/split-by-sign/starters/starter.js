const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add each value of v to the end of pos (> 0) or neg (< 0). A 0 goes in neither.
function splitBySign(v, pos, neg) {
  // TODO: your code here
}

// Return the text of one output line: the values with single spaces, or EMPTY.
function lineOf(w) {
  // TODO: your code here
  return "";
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const pos = [];
const neg = [];
splitBySign(v, pos, neg);
process.stdout.write(lineOf(pos) + "\n" + lineOf(neg) + "\n");
