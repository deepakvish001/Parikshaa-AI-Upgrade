const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Put x so that it becomes value number p (1-based). Shift from the end to make a hole.
function insertAt(a, size, p, x) {
  for (let i = size; i > p - 1; i--) a[i] = a[i - 1];
  a[p - 1] = x;
  return size + 1;
}

// Remove value number p (1-based). Shift the values after it one box to the left.
function deleteAt(a, size, p) {
  for (let i = p - 1; i < size - 1; i++) a[i] = a[i + 1];
  return size - 1;
}

// Reverse only the boxes in use: a[0..size - 1].
function reverseShelf(a, size) {
  let left = 0, right = size - 1;
  while (left < right) {
    const t = a[left];
    a[left] = a[right];
    a[right] = t;
    left++;
    right--;
  }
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
