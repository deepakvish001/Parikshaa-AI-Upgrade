const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep two doubly linked lists (class 1 and class 2), most recently used first, and a map
// from key to node. Real nodes, or an array pool with sentinels, both work.
let cap = 0;

// Return the value of the tray, or -1 if it is not on the counter. A hit is a use.
function getTray(key) {
  // TODO: your code here
  return 0;
}

// Add or update the tray. If a new tray comes and the counter is full, first remove the
// least recently used tray of class 1, or of class 2 if there is no class 1 tray.
function putTray(key, value, cls) {
  // TODO: your code here
}

// read the input, solve, print
