const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Put x so that it becomes value number p (p counts from 1). Shift the values from
// the end to make a hole, then return the new size.
function insertAt(a, size, p, x) {
  // TODO: your code here
  return size;
}

// Remove value number p (p counts from 1). Shift the values after it one box left,
// then return the new size.
function deleteAt(a, size, p) {
  // TODO: your code here
  return size;
}

// Reverse only the boxes in use: a[0] to a[size - 1].
function reverseShelf(a, size) {
  // TODO: your code here
}

const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n + q).fill(0);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
let size = n;
let pos = 2 + n;
for (let t = 0; t < q; t++) {
  const op = data[pos];
  if (op === "I") {
    size = insertAt(a, size, Number(data[pos + 1]), Number(data[pos + 2]));
    pos += 3;
  } else if (op === "D") {
    size = deleteAt(a, size, Number(data[pos + 1]));
    pos += 2;
  } else {
    reverseShelf(a, size);
    pos += 1;
  }
}
process.stdout.write(a.slice(0, size).join(" ") + "\n");
