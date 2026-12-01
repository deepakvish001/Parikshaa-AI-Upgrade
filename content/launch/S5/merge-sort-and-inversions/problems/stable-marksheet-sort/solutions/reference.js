const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let tmp = []; // one shared buffer for every merge

// Sort order[lo..hi] (roll positions) by marks, highest first. Equal marks keep their input order.
function mergeSortByMarks(order, marks, lo, hi) {
  if (lo >= hi) return;
  const mid = lo + ((hi - lo) >> 1);
  mergeSortByMarks(order, marks, lo, mid);
  mergeSortByMarks(order, marks, mid + 1, hi);
  let i = lo;
  let j = mid + 1;
  let w = lo;
  while (i <= mid && j <= hi) {
    // >= : on equal marks the left student goes first, so the sort is stable.
    if (marks[order[i]] >= marks[order[j]]) tmp[w++] = order[i++];
    else tmp[w++] = order[j++];
  }
  while (i <= mid) tmp[w++] = order[i++];
  while (j <= hi) tmp[w++] = order[j++];
  for (w = lo; w <= hi; w++) order[w] = tmp[w];
}

// order[p] is the input position of the student who is now at position p.
function countMoved(order) {
  let moved = 0;
  for (let p = 0; p < order.length; p++) if (order[p] !== p) moved++;
  return moved;
}

const n = Number(data[0]);
const names = [];
const marks = [];
for (let q = 0; q < n; q++) {
  names.push(data[1 + 2 * q]);
  marks.push(Number(data[2 + 2 * q]));
}
const order = [];
for (let q = 0; q < n; q++) order.push(q);
tmp = new Array(n).fill(0);
mergeSortByMarks(order, marks, 0, n - 1);
const out = order.map((s) => names[s]);
out.push(String(countMoved(order)));
process.stdout.write(out.join("\n") + "\n");
