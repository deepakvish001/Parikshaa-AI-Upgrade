const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Unlink every code that appears more than once. Return the new head.
function keepSingles(head) {
  const dummy = { val: 0, next: head };
  let prev = dummy;
  while (prev.next) {
    let node = prev.next;
    if (node.next && node.next.val === node.val) {
      const bad = node.val;
      while (node && node.val === bad) node = node.next;
      prev.next = node;
    } else {
      prev = node;
    }
  }
  return dummy.next;
}

let head = null;
for (let i = data.length - 1; i >= 1; i--) head = { val: data[i], next: head };
const kept = [];
for (let node = keepSingles(head); node; node = node.next) kept.push(node.val);
console.log(kept.length ? kept.join(" ") : "-");
