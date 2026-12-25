const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are indexed 1..n. parent[i] and dist[i] matter for i >= 2.
// Returns [total van distance, boxes left outside depot 1].
function moveReturns(n, k, parent, dist, have, room) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
