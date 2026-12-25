const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Node {
  constructor(val, next) {
    this.val = val;
    this.next = next;
  }
}

// Reverse groups of k nodes counted from the tail. Return the new head.
function reverseFromTail(head, k) {
  let n = 0;
  for (let node = head; node !== null; node = node.next) n++;
  const dummy = new Node(0, head);
  let before = dummy;
  for (let i = 0; i < n % k; i++) before = before.next;
  for (let group = 0; group < Math.floor(n / k); group++) {
    const tail = before.next;
    for (let step = 0; step < k - 1; step++) {
      const moved = tail.next;
      tail.next = moved.next;
      moved.next = before.next;
      before.next = moved;
    }
    before = tail;
  }
  return dummy.next;
}

const k = data[1];
let head = null;
for (let i = data.length - 1; i >= 2; i--) head = new Node(data[i], head);
const out = [];
for (let node = reverseFromTail(head, k); node !== null; node = node.next) out.push(node.val);
console.log(out.join(" "));
