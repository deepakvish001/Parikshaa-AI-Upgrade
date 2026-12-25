const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// All doubled areas stay below 2^53, so plain numbers are exact. d may be rounded only when it is far above any area.
function countCuts(x, y, d) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
