const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// The counts v(r, 1..C) of a grid with r rows, where C = top.length.
function farRow(r, p, q, top, left) {
  return new Array(top.length).fill(0);
}

// Return the last row and the last column.
function relayEdges(p, q, top, left) {
  // TODO: your code here
  return [[], []];
}

// read the input, solve, print
