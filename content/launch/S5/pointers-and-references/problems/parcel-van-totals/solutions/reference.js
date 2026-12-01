const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Walk one train from its first van until 0 (null): count the vans and add their loads.
// A total is at most 3 * 10^13, below 2^53, so a Number is exact.
function trainTotals(head, w, nxt) {
  let count = 0;
  let total = 0;
  let cur = head;
  while (cur !== 0) {
    count++;
    total += w[cur];
    cur = nxt[cur];
  }
  return [count, total];
}

const n = Number(data[0]);
const k = Number(data[1]);
// Index 0 is the null van; real vans are 1..n.
const w = [0];
const nxt = [0];
for (let i = 0; i < n; i++) w.push(Number(data[2 + i]));
for (let i = 0; i < n; i++) nxt.push(Number(data[2 + n + i]));
const out = [];
for (let q = 0; q < k; q++) {
  const [count, total] = trainTotals(Number(data[2 + 2 * n + q]), w, nxt);
  out.push(count + " " + total);
}
process.stdout.write(out.join("\n") + "\n");
