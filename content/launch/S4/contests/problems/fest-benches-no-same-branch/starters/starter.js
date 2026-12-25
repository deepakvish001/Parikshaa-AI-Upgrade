const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seatBenches(k, branch) {
  // TODO: your code here
  return branch.map(() => 1);
}

// read the input, solve, print
