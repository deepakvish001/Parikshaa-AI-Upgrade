const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Close the hole at box p - 1: every value after it moves one box to the LEFT,
// starting next to the hole. Then one box fewer is in use.
function deleteAt(a, size, p) {
  const pos = p - 1;
  for (let i = pos; i < size - 1; i++) {
    a[i] = a[i + 1];
  }
  size--;
  return size;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const p = Number(data[1 + n]);
const newSize = deleteAt(a, n, p);
process.stdout.write(a.slice(0, newSize).join(" ") + "\n");
