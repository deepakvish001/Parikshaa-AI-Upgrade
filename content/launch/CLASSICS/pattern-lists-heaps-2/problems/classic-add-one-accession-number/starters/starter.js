const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Node {
  constructor(val, next) {
    this.val = val;
    this.next = next;
  }
}

// head is the card with the most significant digit. Return the head of number + 1.
function addOne(head) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
