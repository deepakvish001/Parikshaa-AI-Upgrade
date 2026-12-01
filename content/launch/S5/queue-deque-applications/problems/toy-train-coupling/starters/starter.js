const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: an array train with room on both sides, the coaches in train[head..tail-1],
// and at[x] = the index of coach x, or -1 when it is not attached.
let train = [];
let head = 0;
let tail = 0;
const at = new Int32Array(100001).fill(-1);

// Attach coach x next to the engine.
function attachFront(x) {
  // TODO: your code here
}

// Attach coach x at the back of the train.
function attachBack(x) {
  // TODO: your code here
}

// Remove the coach next to the engine and return its number, or -1 if the train is empty.
function detachFront() {
  // TODO: your code here
  return -1;
}

// Remove the last coach and return its number, or -1 if the train is empty.
function detachBack() {
  // TODO: your code here
  return -1;
}

// Return the position of coach x counted from the engine (1 = next to the engine), or -1 if it is not attached.
function positionOf(x) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
