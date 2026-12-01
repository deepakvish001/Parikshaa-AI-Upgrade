const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse a in place. i is the left index of the next pair, j its mirror.
// JS passes the reference to the array, so every call changes the same array.
function reverseFrom(a, i) {
  const j = a.length - 1 - i;
  // Base case: the indexes met (odd n) or crossed (even n). Nothing is left to swap.
  if (i >= j) return;
  const tmp = a[i];
  a[i] = a[j];
  a[j] = tmp;
  // Leap of faith: reverseFrom(a, i + 1) reverses the middle part a[i + 1 .. j - 1].
  reverseFrom(a, i + 1);
}

const n = Number(data[0]);
const a = [];
for (let k = 0; k < n; k++) a.push(Number(data[1 + k]));
reverseFrom(a, 0);
process.stdout.write(a.join(" ") + "\n");
