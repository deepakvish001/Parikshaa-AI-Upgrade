const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[0..n-1] are the hardnesses, tests[j] = [l, r], 1-based. Return the answers.
function leastStart(h, tests) {
  // TODO: your code here
  return tests.map(() => 0);
}

// read the input, solve, print
