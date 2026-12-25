const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


function tentCounts(n, d) {
  // TODO: your code here
  return new Array(n + 1).fill(0);
}

// read the input, solve, print
