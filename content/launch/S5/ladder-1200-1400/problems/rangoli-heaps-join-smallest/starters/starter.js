const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// w: the weights of the heaps in a row. Every round join the two NEIGHBOUR heaps with the
// smallest total (the leftmost such pair on ties); the round costs that total.
// Return the total cost until one heap is left (0 if there is only one heap).
function joinCost(w) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
