const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tracks and asks hold pairs. Return the answers in the order of asks.
function firstBackupDays(n, tracks, asks) {
  // TODO: your code here
  return asks.map(() => -1);
}

// read the input, solve, print
