const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Remove the p-th fare (p counts from 1) by moving every later fare one box to the left.
// Change the array a itself and return the new size: the code below prints the first newSize boxes.
function deleteAt(a, size, p) {
  // TODO: your code here
  return size;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const p = Number(data[1 + n]);
const newSize = deleteAt(a, n, p);
process.stdout.write(a.slice(0, newSize).join(" ") + "\n");
