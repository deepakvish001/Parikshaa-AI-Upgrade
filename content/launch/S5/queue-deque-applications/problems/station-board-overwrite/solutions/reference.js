const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let n = 0;
let slots = [];
let front = 0;
let count = 0;

function addNumber(x) {
  // The next free slot is front + count, wrapped with % n.
  const rear = (front + count) % n;
  slots[rear] = x;
  if (count === n) {
    // Full: rear was the oldest number's slot, so x replaced it and the oldest is now the next slot.
    front = (front + 1) % n;
  } else {
    count++;
  }
}

function dropOldest() {
  // Return the oldest number and remove it, or -1 when the board is empty.
  if (count === 0) return -1;
  const x = slots[front];
  front = (front + 1) % n;
  count--;
  return x;
}

function kthOldest(k) {
  // Only the count numbers from front are real; a bigger k has no answer.
  if (k > count) return -1;
  return slots[(front + k - 1) % n];
}

n = Number(data[0]);
const q = Number(data[1]);
slots = new Array(n).fill(0);
const out = [];
let p = 2;
for (let i = 0; i < q; i++) {
  const op = data[p++];
  if (op === "A") {
    addNumber(Number(data[p++]));
  } else if (op === "D") {
    const x = dropOldest();
    out.push(x === -1 ? "EMPTY" : String(x));
  } else {
    const x = kthOldest(Number(data[p++]));
    out.push(x === -1 ? "NONE" : String(x));
  }
}
const left = [];
for (let i = 0; i < count; i++) left.push(String(slots[(front + i) % n]));
out.push(left.length ? left.join(" ") : "EMPTY");
process.stdout.write(out.join("\n") + "\n");
