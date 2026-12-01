const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: a ring a of cap slots (cap = q is enough), the physical front slot head, size people,
// and rev = true when the line has turned round an odd number of times.
let cap = 1;
let a = null;
let head = 0;
let size = 0;
let rev = false;

// Student x joins at the end the counter is serving now.
function joinFront(x) {
  // TODO: your code here
}

// Student x joins at the far end of the line.
function joinBack(x) {
  // TODO: your code here
}

// The student at the front is served and leaves: return them, or -1 if the line is empty.
function leaveFront() {
  // TODO: your code here
  return -1;
}

// The student at the far end leaves: return them, or -1 if the line is empty.
function leaveBack() {
  // TODO: your code here
  return -1;
}

// The counter moves to the other end of the line: the front becomes the back. Must be O(1).
function aboutTurn() {
  // TODO: your code here
}

// Return the i-th student from the front, or -1 if fewer than i are in the line.
function personAt(i) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
