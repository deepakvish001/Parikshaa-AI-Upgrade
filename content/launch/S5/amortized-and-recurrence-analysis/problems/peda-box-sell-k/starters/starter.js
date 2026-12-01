const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: the pile as a stack (the top is the box added last) and the total cost.
const pile = [];
let cost = 0;

// Put box w on top of the pile and add its cost.
function addBox(w) {
  // TODO: your code here
}

// Sell up to k boxes from the top, add their cost, and return how many were sold.
function sellBoxes(k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
