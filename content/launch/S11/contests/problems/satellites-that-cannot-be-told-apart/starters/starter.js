const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// model[1..n]. Return the number of twins of satellites 1..n.
function twins(n, model, links) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
