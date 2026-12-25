const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// head is the first node of the sorted list (head.val, head.next). Return the preorder.
function balancedPreorder(head) {
  let count = 0;
  for (let p = head; p; p = p.next) count++;
  const out = new Array(count);
  let cur = head;
  const build = (k, at) => {
    if (k === 0) return;
    const lo = k >> 1;
    build(lo, at + 1);
    out[at] = cur.val;
    cur = cur.next;
    build(k - 1 - lo, at + 1 + lo);
  };
  build(count, 0);
  return out;
}

let head = null;
for (let i = data[0]; i >= 1; i--) head = { val: data[i], next: head };
console.log(balancedPreorder(head).join(" "));
