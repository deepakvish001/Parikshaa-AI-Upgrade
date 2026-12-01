const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// read walks over every box; write is the next box for a value we keep.
// Kept values are copied forward in order, then the tail is filled with zeros.
function moveZerosToEnd(a) {
  const n = a.length;
  let write = 0;
  for (let read = 0; read < n; read++) {
    if (a[read] !== 0) {
      a[write] = a[read];
      write++;
    }
  }
  for (let i = write; i < n; i++) {
    a[i] = 0;
  }
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
moveZerosToEnd(a);
process.stdout.write(a.join(" ") + "\n");
