const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// design[0..n-1]; queries[i] = [l, r], positions from 1. Return q answers.
function lonelyDesigns(n, design, q, queries) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
