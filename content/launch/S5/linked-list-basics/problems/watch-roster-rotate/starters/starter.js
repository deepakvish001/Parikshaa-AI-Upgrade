const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nxt[i] is the guard after guard i on the roster (0 = none); guards are 1..n.
// Move the last guard to the top k times (k can be 10^18) and return the new first guard.
// k does not fit in a Number exactly: read it with BigInt(token).
function rotateRight(nxt, head, k) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
