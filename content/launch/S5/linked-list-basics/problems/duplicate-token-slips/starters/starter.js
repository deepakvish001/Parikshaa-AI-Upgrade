const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// tok[i] is the token on slip i, nxt[i] the slip after it (0 = none); tokens never go down.
// Unlink every slip whose token equals the slip kept just before it; return how many were unlinked.
function removeDuplicates(tok, nxt, head) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
