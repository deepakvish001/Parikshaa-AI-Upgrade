const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// r[i] is the range of office i + 1; edges holds [u, v, w]. Return n counts.
function mailPartners(n, r, edges) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
