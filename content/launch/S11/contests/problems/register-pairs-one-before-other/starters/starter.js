const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c has the n customer numbers in register order. Return one answer for each [x, y] in queries.
function countBefore(n, c, queries) {
  // TODO: your code here
  return new Array(queries.length).fill(0);
}

// read the input, solve, print
