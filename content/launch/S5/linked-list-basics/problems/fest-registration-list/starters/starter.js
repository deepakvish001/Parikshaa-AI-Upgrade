const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// val[i] and nxt[i] are the value and the next node of node i; node 0 is null.
let val = [0];
let nxt = [0];
let head = 0;
let tail = 0;

// Add a node with value v at the end of the list, keeping head and tail correct.
function pushBack(v) {
  // TODO: your code here
}

// read the input, solve, print
