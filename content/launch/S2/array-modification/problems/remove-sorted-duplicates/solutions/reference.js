const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a is in non-decreasing order. Keep one copy of each value at the front, in order.
// Return how many values were kept.
function removeDuplicates(a) {
  let write = 1;
  for (let read = 1; read < a.length; read++) {
    if (a[read] !== a[write - 1]) {
      a[write] = a[read];
      write++;
    }
  }
  return write;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const m = removeDuplicates(a);
process.stdout.write(m + "\n" + a.slice(0, m).join(" ") + "\n");
