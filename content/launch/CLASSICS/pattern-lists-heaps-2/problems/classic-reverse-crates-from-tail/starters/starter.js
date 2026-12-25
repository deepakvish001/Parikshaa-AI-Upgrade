const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Node {
  constructor(val, next) {
    this.val = val;
    this.next = next;
  }
}

// Reverse groups of k nodes counted from the tail. Return the new head.
function reverseFromTail(head, k) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
