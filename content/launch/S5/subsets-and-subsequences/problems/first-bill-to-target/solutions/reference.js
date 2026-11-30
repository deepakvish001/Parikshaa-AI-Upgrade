const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Returns true if the notes a[i..] can add to sum and reach exactly k.
// cur holds the 1-based indices taken so far. On true, cur is left holding the answer.
function findFirst(a, i, sum, k, cur) {
  if (i === a.length) return sum === k;
  // Take note i first.
  cur.push(i + 1);
  if (findFirst(a, i + 1, sum + a[i], k, cur)) return true;
  // Taking it did not work: undo, then try skipping it.
  cur.pop();
  return findFirst(a, i + 1, sum, k, cur);
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let q = 0; q < t; q++) {
  const n = data[pos++];
  const k = data[pos++];
  const a = data.slice(pos, pos + n);
  pos += n;
  const cur = [];
  out.push(findFirst(a, 0, 0, k, cur) ? cur.join(" ") : "-1");
}
process.stdout.write(out.join("\n") + "\n");
