const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// p is the dial string, x holds BigInt values. Return the q answers as BigInt, -1n when there is none.
function firstTokens(p, q, x) {
  // TODO: your code here
  return new Array(q).fill(-1n);
}

// read the input, solve, print
