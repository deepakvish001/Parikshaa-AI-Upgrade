const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n and worth[i] for i = 1..n (index 0 is not used). Return an array of n answers.
function bestPlans(n, ropes, up, worth) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
