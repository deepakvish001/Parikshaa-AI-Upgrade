const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
// neg[head .. neg.length - 1] is the queue of loss indices still in the window, oldest first.
const neg = [];
let head = 0;
const out = [];
for (let i = 0; i < n; i++) {
  if (a[i] < 0) neg.push(i);
  if (i >= k - 1) {
    while (head < neg.length && neg[head] < i - k + 1) head++;
    out.push(head < neg.length ? a[neg[head]] : 0);
  }
}
process.stdout.write(out.join(" ") + "\n");
