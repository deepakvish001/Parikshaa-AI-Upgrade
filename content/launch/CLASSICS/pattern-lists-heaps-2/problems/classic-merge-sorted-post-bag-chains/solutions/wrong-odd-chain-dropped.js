const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// heads[i] is the first node { pin, next } of chain i, or null. Return the first node of the joined chain.
function mergeBags(heads) {
  const joinTwo = (a, b) => {
    const dummy = { pin: 0, next: null };
    let tail = dummy;
    while (a && b) {
      if (a.pin <= b.pin) {
        tail.next = a;
        a = a.next;
      } else {
        tail.next = b;
        b = b.next;
      }
      tail = tail.next;
    }
    tail.next = a || b;
    return dummy.next;
  };
  const k = heads.length;
  let row = heads;
  while (row.length > 1) {
    const next = [];
    for (let i = 0; i + 1 < row.length; i += 2) next.push(joinTwo(row[i], row[i + 1]));
    row = next;
  }
  return row[0];
}

let at = 1;
const heads = [];
for (let i = 0; i < data[0]; i++) {
  const c = data[at++];
  let head = null;
  for (let j = at + c - 1; j >= at; j--) head = { pin: data[j], next: head };
  heads.push(head);
  at += c;
}
const pins = [];
for (let node = mergeBags(heads); node; node = node.next) pins.push(node.pin);
console.log(pins.length ? pins.join(" ") : "EMPTY");
