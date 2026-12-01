const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// c[k] is the number of plates of kind k + 1. Return the row of kinds (numbers from 1) made by
// the caterer's rule: at each spot, the kind with the most plates left that is not the kind
// just placed, smaller number on a tie. Return null if no good row exists.
// Suggested: a heap of kinds (in an array) ordered by plates left, then by kind number.
function arrangeRow(c) {
  // TODO: your code here
  return null;
}

// read the input, solve, print
