const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds [a, b] ropes. Return the answers for knots 1..n.
function extraRope(n, edges) {
  // TODO: your code here
  return new Array(n).fill(-1);
}

// read the input, solve, print
