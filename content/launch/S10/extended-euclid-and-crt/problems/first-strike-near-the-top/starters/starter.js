const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// m, v, w are BigInt. Return [k, mark]: the first strike k >= 1 with the hand within w marks of 0.
function nearTop(m, v, w) {
  // TODO: your code here
  return [0n, 0n];
}

// read the input, solve, print
