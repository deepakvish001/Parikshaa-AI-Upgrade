const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// Return [the number of moves (a BigInt), the list of the final numbers].
function lastCircle(a) {
  // TODO: your code here
  return [0n, a];
}

// read the input, solve, print
