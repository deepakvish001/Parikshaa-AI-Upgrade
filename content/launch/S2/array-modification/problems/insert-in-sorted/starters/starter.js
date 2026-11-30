const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a holds size values in non-decreasing order, plus one free box at the end (a[size]).
// Put x in its place, after any values equal to x, by shifting the bigger values right.
// Return the box index (0-based) where x was put.
function insertInSorted(a, size, x) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const x = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
a.push(0); // one free box at the end
const p = insertInSorted(a, n, x);
process.stdout.write(p + 1 + "\n" + a.join(" ") + "\n");
