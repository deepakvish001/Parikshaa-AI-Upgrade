const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// marks[k] = line[k] XOR line[k + 1]. Return the n tokens.
function restoreLine(n, marks) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
