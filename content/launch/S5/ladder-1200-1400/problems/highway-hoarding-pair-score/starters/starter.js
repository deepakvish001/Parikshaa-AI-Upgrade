const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((v) => v.length > 0);

// x: positions (strictly increasing), h: brightness. For i < j with x[j] - x[i] <= k the score is
// h[i] + h[j] + (x[j] - x[i]). Return the largest score, or null if no pair is allowed.
function bestPair(x, h, k) {
  // TODO: your code here
  return null;
}

// read the input, solve, print
