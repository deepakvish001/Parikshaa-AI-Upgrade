const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The usual merge of two sorted lists. It writes a.length + b.length numbers.
function mergeTwo(a, b) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) out.push(a[i++]);
    else out.push(b[j++]);
  }
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
}

// Merge in rounds: pairs (1, 2), (3, 4), ... ; an odd last list waits, at the end, for free.
// Returns [the one sorted list, the total moves].
function mergeRounds(lists) {
  let moves = 0;
  while (lists.length > 1) {
    const nxt = [];
    for (let t = 0; t + 1 < lists.length; t += 2) {
      moves += lists[t].length + lists[t + 1].length;
      nxt.push(mergeTwo(lists[t], lists[t + 1]));
    }
    if (lists.length % 2 === 1) nxt.push(lists[lists.length - 1]);
    lists = nxt;
  }
  return [lists[0], moves];
}

const k = Number(data[0]);
let pos = 1;
const lists = [];
for (let q = 0; q < k; q++) {
  const m = Number(data[pos]);
  const l = [];
  for (let x = 0; x < m; x++) l.push(Number(data[pos + 1 + x]));
  lists.push(l);
  pos += 1 + m;
}
const [merged, moves] = mergeRounds(lists);
process.stdout.write(merged.join(" ") + "\n" + String(moves) + "\n");
