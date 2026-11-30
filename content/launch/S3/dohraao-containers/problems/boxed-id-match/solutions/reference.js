// Numbers in JavaScript compare by value with ===, and a Set answers membership in O(1) on
// average. Ids are at most 10^9, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = new Array(n);
const b = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
for (let i = 0; i < n; i++) b[i] = Number(data[1 + n + i]);
const inb = new Set(b);
let same = 0;
let found = 0;
for (let i = 0; i < n; i++) {
  if (a[i] === b[i]) same++;
  if (inb.has(a[i])) found++;
}
process.stdout.write(`${same} ${found}\n`);
