const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Colours are 1 to 100000. All the work of all goBack calls together must be O(q).

// Thread a bead of colour c at the end of the string.
function addBead(c) {
  // TODO: your code here
}

// Tie a knot: remember the string as it is now.
function savePoint() {
  // TODO: your code here
}

// Go back to the newest knot still there and use it up. With no knot, nothing happens.
function goBack() {
  // TODO: your code here
}

// Return how many different colours are on the string now.
function colourCount() {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
