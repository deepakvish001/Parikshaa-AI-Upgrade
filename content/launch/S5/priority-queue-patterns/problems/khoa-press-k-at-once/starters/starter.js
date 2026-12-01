const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return the smallest total effort to press all lumps w into one block. A press takes
// between 2 and k lumps and costs their total weight. One lump alone costs 0.
// Suggested: a min-heap in an array, and think about how many lumps the FIRST press should take.
function minPressCost(w, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
