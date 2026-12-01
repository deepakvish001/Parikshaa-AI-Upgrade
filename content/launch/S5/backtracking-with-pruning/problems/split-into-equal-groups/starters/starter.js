const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Give a group (1..k) to the box order[p], then to the boxes after it.
// sums[j] is the weight already in group j. Return true when every box has a group.
function place(p, order, w, k, target, sums, group) {
  // TODO: your code here
  return false;
}

// Return the group of every box (1..k), or null when no split exists.
function splitGroups(w, k) {
  // TODO: your code here
  return null;
}

// read the input, solve, print
