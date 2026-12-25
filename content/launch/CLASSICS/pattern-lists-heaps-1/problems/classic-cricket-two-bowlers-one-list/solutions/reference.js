const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A node is { v, next }. Relink the nodes so that v never goes down. Return the new first node.
function sortReadings(head) {
  let odd = head;
  let evenChain = null;
  while (odd !== null && odd.next !== null) {
    const even = odd.next;
    odd.next = even.next;
    even.next = evenChain;
    evenChain = even;
    odd = odd.next;
  }
  let a = head;
  let b = evenChain;
  const dummy = { v: 0, next: null };
  let tail = dummy;
  while (a !== null && b !== null) {
    if (a.v <= b.v) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a !== null ? a : b;
  return dummy.next;
}

let head = null;
for (let i = data[0]; i >= 1; i--) head = { v: data[i], next: head };
const out = [];
for (let p = sortReadings(head); p !== null; p = p.next) out.push(p.v);
console.log(out.join(" "));
