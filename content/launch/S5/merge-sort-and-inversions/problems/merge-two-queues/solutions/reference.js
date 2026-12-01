const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

function mergeQueues(a, b) {
  const n = a.length, m = b.length;
  let i = 0, j = 0;
  const res = [];
  // Both queues still have students: compare the two students at the front.
  while (i < n && j < m) {
    // <= sends queue A first on equal heights: this keeps the merge stable.
    if (a[i] <= b[j]) { res.push("A" + (i + 1)); i++; }
    else { res.push("B" + (j + 1)); j++; }
  }
  // One queue is empty now. The rest of the other queue is already in order.
  while (i < n) { res.push("A" + (i + 1)); i++; }
  while (j < m) { res.push("B" + (j + 1)); j++; }
  return res;
}

const n = data[0], m = data[1];
const a = data.slice(2, 2 + n), b = data.slice(2 + n, 2 + n + m);
process.stdout.write(mergeQueues(a, b).join(" ") + "\n");
