const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a holds size heights and has one free box at the end (a.length === size + 1).
// Put x so that it becomes the p-th pot (p counts from 1), shifting the rest one box right.
// Change the array a itself: the code below prints all size + 1 boxes.
function insertAt(a, size, p, x) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = new Array(n + 1).fill(0);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const p = Number(data[1 + n]);
const x = Number(data[2 + n]);
insertAt(a, n, p, x);
process.stdout.write(a.join(" ") + "\n");
