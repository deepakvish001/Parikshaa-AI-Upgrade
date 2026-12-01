const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the coach after coach i (0 = none); slot 0 is a dummy in front of the rake, so nxt[0] is the
// front coach. Cut out the coaches at places l..r, turn the piece around, and couple it after the p-th coach
// of the rake that is left (p = 0: at the front), by changing links only.
function shunt(nxt, l, r, p) {
  // TODO: your code here
}

// read the input, solve, print
