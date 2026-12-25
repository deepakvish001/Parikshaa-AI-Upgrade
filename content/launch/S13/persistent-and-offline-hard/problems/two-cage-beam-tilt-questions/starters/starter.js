const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[0..n-1] are the weights, plans[j] is [l, r, x]. Return the answers.
function smallestTilt(n, k, w, plans) {
  // TODO: your code here
  return plans.map(() => 0);
}

// read the input, solve, print
