const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the book after book i (0 = none). Turn every full group of k books around
// by relinking; a last group of fewer than k stays as it is. Return the new first book.
function reverseInGroups(nxt, head, k) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
