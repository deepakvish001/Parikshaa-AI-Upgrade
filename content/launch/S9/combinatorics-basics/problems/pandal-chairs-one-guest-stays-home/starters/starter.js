const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countWithout(a) {
  // TODO: your code here
  return a.map(() => 0);
}

// read the input, solve, print
