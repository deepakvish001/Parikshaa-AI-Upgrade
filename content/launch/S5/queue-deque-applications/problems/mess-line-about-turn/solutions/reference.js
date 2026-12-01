const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The line lives in a ring of cap slots: the physical front is slot head, and size people follow it.
// rev = true means "about turn" was called an odd number of times: the logical front is the physical back.
let cap = 1;
let a = null;
let head = 0;
let size = 0;
let rev = false;

function putAtPhysicalFront(x) {
  head = (head - 1 + cap) % cap;
  a[head] = x;
}

function putAtPhysicalBack(x) {
  a[(head + size) % cap] = x;
}

function joinFront(x) {
  if (rev) putAtPhysicalBack(x);
  else putAtPhysicalFront(x);
  size++;
}

function joinBack(x) {
  if (rev) putAtPhysicalFront(x);
  else putAtPhysicalBack(x);
  size++;
}

function takePhysicalFront() {
  const x = a[head];
  head = (head + 1) % cap;
  size--;
  return x;
}

function takePhysicalBack() {
  const x = a[(head + size - 1) % cap];
  size--;
  return x;
}

function leaveFront() {
  // Remove the person at the logical front and return them, or -1 if the line is empty.
  if (size === 0) return -1;
  return rev ? takePhysicalBack() : takePhysicalFront();
}

function leaveBack() {
  if (size === 0) return -1;
  return rev ? takePhysicalFront() : takePhysicalBack();
}

function aboutTurn() {
  // O(1): nobody moves, we only swap which end we call the front.
  rev = !rev;
}

function personAt(i) {
  // The i-th person from the logical front, or -1 if the line is shorter than i.
  if (i > size) return -1;
  const off = rev ? size - i : i - 1;
  return a[(head + off) % cap];
}

const q = Number(data[0]);
cap = q;
a = new Int32Array(cap);
const out = [];
let p = 1;
for (let k = 0; k < q; k++) {
  const op = data[p++];
  if (op === "F") joinFront(Number(data[p++]));
  else if (op === "B") joinBack(Number(data[p++]));
  else if (op === "f" || op === "b") {
    const x = op === "f" ? leaveFront() : leaveBack();
    out.push(x === -1 ? "EMPTY" : String(x));
  } else if (op === "R") aboutTurn();
  else {
    const x = personAt(Number(data[p++]));
    out.push(x === -1 ? "NONE" : String(x));
  }
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
