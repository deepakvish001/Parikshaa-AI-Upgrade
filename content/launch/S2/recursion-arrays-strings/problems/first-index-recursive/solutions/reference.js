const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The array is passed by reference: no copy is made, only the index i changes.
function firstIndex(a, i, x) {
  // Base case 1: we walked past the end, so x is not in the array.
  if (i === a.length) return -1;
  // Base case 2: found at i. It is the first one, because 0..i-1 were already checked.
  if (a[i] === x) return i;
  // Leap of faith: firstIndex(a, i + 1, x) finds the first x in a[i+1..].
  return firstIndex(a, i + 1, x);
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const q = Number(data[1 + n]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[2 + n + k]);
  out.push(String(firstIndex(a, 0, x)));
}
process.stdout.write(out.join("\n") + "\n");
