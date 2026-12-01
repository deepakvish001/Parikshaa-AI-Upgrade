const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The train lives in an array with room on both sides: coaches are in train[head..tail-1].
// Attaching at the front writes to head - 1, so the index of a coach never changes while it is attached.
let train = [];
let head = 0;
let tail = 0;
const at = new Int32Array(100001).fill(-1); // coach number -> its index in train, or -1

function attachFront(x) {
  head--;
  train[head] = x;
  at[x] = head;
}

function attachBack(x) {
  train[tail] = x;
  at[x] = tail;
  tail++;
}

function detachFront() {
  // Return the coach at the engine end and remove it, or -1 if the train is empty.
  if (head === tail) return -1;
  const x = train[head];
  at[x] = -1;
  head++;
  return x;
}

function detachBack() {
  if (head === tail) return -1;
  tail--;
  const x = train[tail];
  at[x] = -1;
  return x;
}

function positionOf(x) {
  // Position from the engine, 1-based: how far the coach's index is from head, plus 1.
  if (at[x] === -1) return -1;
  return at[x] - head + 1;
}

const q = Number(data[0]);
train = new Int32Array(2 * q + 2);
head = tail = q + 1;
const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const op = data[p++];
  if (op === "F") attachFront(Number(data[p++]));
  else if (op === "B") attachBack(Number(data[p++]));
  else if (op === "P") {
    const r = positionOf(Number(data[p++]));
    out.push(r === -1 ? "GONE" : String(r));
  } else {
    const x = op === "f" ? detachFront() : detachBack();
    out.push(x === -1 ? "EMPTY" : String(x));
  }
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
