const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] is [t, x, y]; y is 0 for types 3 and 4. Return [size, groups] per type 4.
function groupLedger(n, events) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
