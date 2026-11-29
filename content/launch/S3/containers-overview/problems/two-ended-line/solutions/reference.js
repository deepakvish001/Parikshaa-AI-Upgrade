// JS arrays have no O(1) push at the front (unshift shifts everything), so this keeps a ring buffer:
// head is the index of the front item and size is the count.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const cap = q + 1;
const buf = new Int32Array(cap);
let head = 0;
let size = 0;
const out = [];
let pos = 1;
for (let i = 0; i < q; i++) {
  const op = data[pos++];
  if (op === "pf") {
    head = (head - 1 + cap) % cap;
    buf[head] = Number(data[pos++]);
    size++;
  } else if (op === "pb") {
    buf[(head + size) % cap] = Number(data[pos++]);
    size++;
  } else if (size === 0) {
    out.push("EMPTY");
  } else if (op === "of") {
    out.push(String(buf[head]));
    head = (head + 1) % cap;
    size--;
  } else {
    out.push(String(buf[(head + size - 1) % cap]));
    size--;
  }
}
process.stdout.write(out.join("\n") + "\n");
