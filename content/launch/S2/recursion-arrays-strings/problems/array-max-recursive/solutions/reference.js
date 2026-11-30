const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Index of the largest value in a[i ..]; on a tie, the first such index.
function bestIndexFrom(a, i) {
  // Base case: only a[i] is left, so i is the answer.
  if (i === a.length - 1) return i;
  // Leap of faith: j is the first index of the largest value in a[i + 1 ..].
  const j = bestIndexFrom(a, i + 1);
  // >= keeps the earlier index i when a[i] ties with a[j].
  if (a[i] >= a[j]) return i;
  return j;
}

const n = Number(data[0]);
const a = [];
for (let k = 0; k < n; k++) a.push(Number(data[1 + k]));
const idx = bestIndexFrom(a, 0);
process.stdout.write(a[idx] + " " + idx + "\n");
