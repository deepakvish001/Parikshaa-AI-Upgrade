const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function daysSince(n, temp) {
  // TODO: your code here
  return new Array(n).fill(-1);
}

// read the input, solve, print
