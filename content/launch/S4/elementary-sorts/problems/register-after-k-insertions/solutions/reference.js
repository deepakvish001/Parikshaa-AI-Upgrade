const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
// After k steps of insertion sort, the first k + 1 sheets are sorted and the rest are
// untouched. So sort only that prefix (with a number comparator, not the default text sort).
const pre = a.slice(0, k + 1).sort((x, y) => x - y);
for (let i = 0; i <= k; i++) a[i] = pre[i];
process.stdout.write(a.join(" ") + "\n");
