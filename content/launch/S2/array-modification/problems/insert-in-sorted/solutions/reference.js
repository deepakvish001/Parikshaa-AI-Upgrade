const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a holds size values in non-decreasing order, plus one free box at the end.
// Shift every value bigger than x one box right, from the end, then put x in the hole.
function insertInSorted(a, size, x) {
  let i = size - 1;
  while (i >= 0 && a[i] > x) {
    a[i + 1] = a[i];
    i--;
  }
  a[i + 1] = x;
  return i + 1;
}

const n = Number(data[0]);
const x = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
a.push(0); // one free box at the end
const p = insertInSorted(a, n, x);
process.stdout.write(p + 1 + "\n" + a.join(" ") + "\n");
