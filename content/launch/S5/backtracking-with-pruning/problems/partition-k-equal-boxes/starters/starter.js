const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

let k = 0;
let target = 0;
let lineW = [];  // weights along the line, heaviest first
let used = [];   // used[p]: parcel at line position p is already in a truck
let truck = [];  // truck[p]: truck number (1..k) of line position p

// Start truck t with the first free parcel of the line, then call loadTruck.
// Return true when every parcel gets a truck.
function openTruck(t) {
  // TODO: your code here
  return false;
}

// Add parcels from line position start on to truck t, which already carries load.
// When the truck is exactly full, call openTruck(t + 1).
function loadTruck(t, start, load, freeAfter) {
  // TODO: your code here
  return false;
}

// Return the truck (1..k) of every parcel in input order, or null when no packing exists.
function packTrucks(w, kk) {
  // TODO: your code here
  return null;
}

// read the input, solve, print
