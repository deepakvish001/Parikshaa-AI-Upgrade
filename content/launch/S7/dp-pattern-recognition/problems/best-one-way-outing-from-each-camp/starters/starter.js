const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds [a, b, w] with camps numbered from 0. Return n scores.
function bestOutings(v, edges) {
  // TODO: your code here
  return new Array(v.length).fill(0);
}

// read the input, solve, print
