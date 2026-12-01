const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Copy every value that is not x to the front of a, in order. Return how many were kept.
function removeAll(a, x) {
  let write = 0;
  for (let read = 0; read < a.length; read++) {
    if (a[read] !== x) {
      a[write] = a[read];
      write++;
    }
  }
  return write;
}

const n = Number(data[0]);
const x = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
const m = removeAll(a, x);
process.stdout.write(m + "\n" + a.slice(0, m).join(" ") + "\n");
