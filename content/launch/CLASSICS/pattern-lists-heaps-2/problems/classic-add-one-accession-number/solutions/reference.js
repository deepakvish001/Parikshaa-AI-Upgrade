const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Node {
  constructor(val, next) {
    this.val = val;
    this.next = next;
  }
}

// head is the card with the most significant digit. Return the head of number + 1.
function addOne(head) {
  let last = null;
  for (let node = head; node !== null; node = node.next) {
    if (node.val !== 9) last = node;
  }
  if (last === null) {
    head = new Node(0, head);
    last = head;
  }
  last.val += 1;
  for (let node = last.next; node !== null; node = node.next) node.val = 0;
  return head;
}

let head = null;
for (let i = data.length - 1; i >= 1; i--) head = new Node(data[i], head);
const out = [];
for (let node = addOne(head); node !== null; node = node.next) out.push(node.val);
console.log(out.join(" "));
