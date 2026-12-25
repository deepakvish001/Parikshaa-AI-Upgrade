const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent, title and copies are for sections 1..n (index 0 unused). Return the scores of 1..n.
function sectionScores(n, parent, title, copies) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
