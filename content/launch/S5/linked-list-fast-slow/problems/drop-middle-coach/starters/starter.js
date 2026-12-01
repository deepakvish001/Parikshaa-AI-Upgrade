const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the coach behind coach i (0 = none); coaches are 1..n.
// Remove the first middle coach (place (n + 1) / 2) by relinking; return the first coach, or 0 if none is left.
function deleteMiddle(nxt, head) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
