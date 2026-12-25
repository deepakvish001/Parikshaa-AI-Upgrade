const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Signal i has cables from the points first[i]..last[i]. Return the answers for 1..n.
function darkSignals(n, first, last) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
