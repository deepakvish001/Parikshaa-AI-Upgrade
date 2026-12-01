// Ids stay strings: "0450" and "450" are different ids.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const cnt = new Map();
const q = [];
let head = 0;
const out = [];
for (let t = 1; t <= n; t++) {
  const x = data[t];
  const c = (cnt.get(x) || 0) + 1;
  cnt.set(x, c);
  if (c === 1) q.push(x);
  while (head < q.length && cnt.get(q[head]) > 1) head++;
  out.push(head < q.length ? q[head] : "NONE");
}
process.stdout.write(out.join("\n") + "\n");
