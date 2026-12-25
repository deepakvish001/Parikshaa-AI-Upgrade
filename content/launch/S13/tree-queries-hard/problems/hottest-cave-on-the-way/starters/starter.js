const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// p[i] is the cave from which cave i was dug. ops[i] is [1, v, r] or [2, u, v], at minute i + 1.
// Return the answers in order. All numbers stay below 2^53.
function hottestOnRoute(n, p, ops) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
