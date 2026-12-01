const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The board: an array slots of size n, front = slot of the oldest number, count = how many numbers are stored.
let n = 0;
let slots = [];
let front = 0;
let count = 0;

// Store x as the newest number. If the board is full, x replaces the oldest number.
function addNumber(x) {
  // TODO: your code here
}

// Remove the oldest number and return it, or -1 if the board is empty.
function dropOldest() {
  // TODO: your code here
  return -1;
}

// Return the k-th oldest stored number (k = 1 is the oldest), or -1 if fewer than k are stored.
function kthOldest(k) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
