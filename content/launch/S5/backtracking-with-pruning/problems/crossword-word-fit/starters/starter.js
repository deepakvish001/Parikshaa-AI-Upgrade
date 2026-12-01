const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Slots 0..i-1 are filled. Fill slots i, i+1, ... and return true when the whole grid is filled.
// A slot is a maximal run of '-' of length at least 2, across or down.
function fillSlot(i) {
  // TODO: your code here
  return false;
}

// read the input, solve, print
