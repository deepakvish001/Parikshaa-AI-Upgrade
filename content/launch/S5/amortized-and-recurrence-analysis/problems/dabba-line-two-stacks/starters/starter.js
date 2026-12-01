const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: crate A (inp), crate B (out) and the count of moves.
const inp = [];
const out = [];
let moves = 0;

// A new dabba with number x goes on top of crate A.
function pushDabba(x) {
  // TODO: your code here
}

// Remove the oldest dabba and return its number, or -1 if there is no dabba.
// Count every dabba moved from crate A to crate B.
function popDabba() {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
