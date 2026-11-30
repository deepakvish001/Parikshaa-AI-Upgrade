// JavaScript has no deque: a ring buffer of 1024 slots (the roster never passes 1000 badges).
// k reaches 10^18, past 2^53, so it is read as a BigInt and reduced mod the size first. A turn
// goes back to front instead when size - (k % size) moves are fewer.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const CAP = 1024;
const ring = new Int32Array(CAP);
let head = 0, size = 0;
for (let i = 0; i < n; i++) ring[size++] = Number(data[2 + i]);
let p = 2 + n;
const out = [];
for (let t = 0; t < q; t++) {
  const op = data[p++];
  if (op === "R") {
    const k = BigInt(data[p++]);
    if (size > 0) {
      const m = Number(k % BigInt(size));
      if (m <= size - m) {
        for (let j = 0; j < m; j++) {
          ring[(head + size) % CAP] = ring[head];
          head = (head + 1) % CAP;
        }
      } else {
        for (let j = 0; j < size - m; j++) {
          const last = (head + size - 1) % CAP;
          head = (head + CAP - 1) % CAP;
          ring[head] = ring[last];
        }
      }
    }
  } else if (op === "A") {
    ring[(head + size) % CAP] = Number(data[p++]);
    size++;
  } else if (op === "F") {
    out.push(size === 0 ? "EMPTY" : String(ring[head]));
  } else if (size === 0) {
    out.push("EMPTY");
  } else {
    out.push(String(ring[head]));
    head = (head + 1) % CAP;
    size--;
  }
}
process.stdout.write(out.join("\n") + "\n");
