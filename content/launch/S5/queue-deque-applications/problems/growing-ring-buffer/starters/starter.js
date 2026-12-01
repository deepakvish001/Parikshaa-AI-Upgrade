const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The ring: slots (size cap), front = slot of the oldest item, count = items stored. 0 marks a free slot.
let slots = [];
let cap = 0;
let front = 0;
let count = 0;
let copies = 0; // items copied by all the growths so far

// Make a ring twice as big and copy the items in queue order into slots 0..count-1; front becomes 0.
function grow() {
  // TODO: your code here
}

// Add x at the rear. If the ring is full, grow it first.
function pushItem(x) {
  // TODO: your code here
}

// Remove the oldest item, free its slot and return it, or return -1 if the ring is empty.
function popItem() {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
