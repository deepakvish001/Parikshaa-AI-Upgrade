const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: a queue made of two stacks.
// in-stack: inV and inG (gcd of everything on it); out-stack: outV and outG (outG[i] = gcd of outV[0..i]).
const inV = [];
const outV = [];
const outG = [];
let inG = 0;

// A batch of x rotis joins the back of the line.
function pushBatch(x) {
  // TODO: your code here
}

// Remove the oldest batch and return its size, or -1 if the line is empty.
function popBatch() {
  // TODO: your code here
  return -1;
}

// Return the gcd of all batches in the line, or 0 if the line is empty.
function lineGcd() {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
