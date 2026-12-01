const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One shelf: an array a of cap slots shared by two stacks.
// Aman (side 0) fills it from the left end, Bilal (side 1) from the right end.
let a = [];
let cap = 0;
let sa = 0; // how many books Aman has on the shelf
let sb = 0; // how many books Bilal has on the shelf

// Put book x on top of this side's stack. Return false if the shelf is full, else true.
function putBook(side, x) {
  // TODO: your code here
  return false;
}

// Take this side's top book and return its number, or -1 if this side has no book.
function takeBook(side) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
