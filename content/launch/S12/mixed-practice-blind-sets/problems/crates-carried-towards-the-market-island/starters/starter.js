const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is p_i for i = 2..n; crates[i] is a_i; both are 1-based. Return n numbers.
function winningMoves(n, parent, crates) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
