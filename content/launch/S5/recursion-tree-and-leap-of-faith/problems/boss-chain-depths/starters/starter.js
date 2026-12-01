const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the level of employee i (a top boss is level 1) and store it in level[i].
// level[x] === 0 means "not known yet". A chain can be 100000 people long: deeper than
// Node's default stack, so use a loop with your own array as the stack.
function levelOf(i, boss, level) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
