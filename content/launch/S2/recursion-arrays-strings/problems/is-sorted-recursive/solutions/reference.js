const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The array is passed by reference: no copy, only the index i moves.
function firstDrop(a, i) {
  // Base case: fewer than two values from i on, so no pair is left to compare.
  if (i + 1 >= a.length) return -1;
  // Base case: the pair (i, i + 1) goes down. It is the first, because every earlier pair was fine.
  if (a[i] > a[i + 1]) return i;
  // Equal neighbours are fine (non-decreasing). Leap of faith: check the pairs from i + 1 on.
  return firstDrop(a, i + 1);
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = [];
  for (let i = 0; i < n; i++) a.push(Number(data[pos + 1 + i]));
  pos += 1 + n;
  const d = firstDrop(a, 0);
  out.push(d === -1 ? "SORTED" : String(d));
}
process.stdout.write(out.join("\n") + "\n");
