const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: the board as a stack, the newest entry on top.
const board = [];

// Remove every entry on top that is not longer than h, write h on top,
// and return how many entries were removed.
function addJump(h) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
