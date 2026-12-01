const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The ring: slots (size cap), front = slot of the oldest item, count = items stored. 0 marks a free slot.
let slots = [];
let cap = 0;
let front = 0;
let count = 0;
let copies = 0; // items copied by all the growths so far

function grow() {
  // Make a ring twice as big and copy the items in queue order into slots 0..count-1.
  const bigger = new Array(2 * cap).fill(0);
  for (let i = 0; i < count; i++) bigger[i] = slots[(front + i) % cap];
  copies += count;
  slots = bigger;
  cap = 2 * cap;
  front = 0;
}

function pushItem(x) {
  if (count === cap) grow();
  slots[(front + count) % cap] = x;
  count++;
}

function popItem() {
  // Return the oldest item and free its slot, or -1 if the ring is empty.
  if (count === 0) return -1;
  const x = slots[front];
  slots[front] = 0;
  front = (front + 1) % cap;
  count--;
  return x;
}

cap = Number(data[0]);
const q = Number(data[1]);
slots = new Array(cap).fill(0);
const out = [];
let p = 2;
for (let i = 0; i < q; i++) {
  if (data[p] === "P") {
    pushItem(Number(data[p + 1]));
    p += 2;
  } else {
    const x = popItem();
    out.push(x === -1 ? "EMPTY" : String(x));
    p += 1;
  }
}
out.push(cap + " " + front + " " + copies);
out.push(slots.map((v) => (v === 0 ? "." : String(v))).join(" "));
process.stdout.write(out.join("\n") + "\n");
