const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each period is [l, r]. Return [blocks, earliestStart].
function sharedSlots(k, a, b) {
  // TODO: your code here
  return [0, -1];
}

// read the input, solve, print
