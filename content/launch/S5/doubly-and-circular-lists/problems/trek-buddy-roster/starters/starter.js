const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none); the arrays have
// room for 2n + 1 nodes. Fill a deep copy as nodes n+1..2n: the k-th card of the list
// (k = 0 for the head) becomes node n + 1 + k, and every arrow of the copy points into the copy.
function copyRoster(n, head, val, nxt, bud) {
  // TODO: your code here
}

// read the input, solve, print
