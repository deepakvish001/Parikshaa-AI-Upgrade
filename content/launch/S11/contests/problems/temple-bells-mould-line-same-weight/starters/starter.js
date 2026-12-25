const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[i] and parent[i] are for moulds numbered from 1 (parent[1] is 0). Each order is [u, v, a, b].
// Return the smallest cost of every order (as a BigInt or a string: a cost can pass 2^53).
function recastCost(w, parent, orders) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
