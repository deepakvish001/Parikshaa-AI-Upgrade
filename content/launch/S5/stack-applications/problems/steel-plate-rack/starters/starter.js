const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The rack: an array a of size cap, and sz = how many plates are on it.
let a = [];
let sz = 0;
let cap = 0;

// Put plate x on top. Return false if the rack is full, else true.
function pushPlate(x) {
  // TODO: your code here
  return false;
}

// Remove the top plate and return its number, or -1 if the rack is empty.
function popPlate() {
  // TODO: your code here
  return -1;
}

// Return the number of the top plate without removing it, or -1 if the rack is empty.
function topPlate() {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
