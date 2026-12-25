const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let size = 1;
let top, seen;
function countFrom(node, eye) {
  let total = 0;
  while (true) {
    if (top[node] <= eye) return total;
    if (node >= size) return total + 1;
    const left = 2 * node;
    if (top[left] <= eye) node = left + 1;
    else { total += seen[node] - seen[left]; node = left; }
  }
}
function pull(node) {
  const left = 2 * node;
  top[node] = Math.max(top[left], top[left + 1]);
  seen[node] = seen[left] + countFrom(left + 1, top[left]);
}
// events are [1, i, v] or [2, l, e], poles numbered from 1. Return the answers of type 2.
function countSeen(heights, events) {
  // TODO: your code here
  return [];
}
// read the input, solve, print
