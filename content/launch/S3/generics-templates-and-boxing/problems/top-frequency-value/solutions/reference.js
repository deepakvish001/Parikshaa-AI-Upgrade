// Int32Array.sort() sorts numbers by value (a plain array would sort them as text).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = new Int32Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
a.sort();
let best = a[0];
let bestCount = 0;
let i = 0;
while (i < n) {
  let j = i;
  while (j < n && a[j] === a[i]) j++;
  if (j - i > bestCount) {
    best = a[i];
    bestCount = j - i;
  }
  i = j;
}
process.stdout.write(`${best} ${bestCount}\n`);
