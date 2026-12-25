const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// p[i] is the cave above cave i, w[i] the starting length of the tunnel between them. ops[i] is {1, v, x}, {2, v, y} or {3, v}.
// Return the answers of the lines of kind 3, in order.
function totalWalk(n, p, w, ops) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
