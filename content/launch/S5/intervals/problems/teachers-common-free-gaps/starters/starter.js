const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// busy: every busy period [l, r] of every teacher, in one list; a teacher is busy during [l, r).
// Return the free windows [a, b] inside [dayStart, dayEnd), in time order.
function freeWindows(dayStart, dayEnd, busy) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
