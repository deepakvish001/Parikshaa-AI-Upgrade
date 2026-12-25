const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// Return the probability (mod MOD) of every position 1..m after k turns.
function needleOdds(m, s, k, jumps) {
  // TODO: your code here
  return new Array(m).fill(0);
}

// read the input, solve, print
