const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// slow is the index of the last number kept; a[0] is always kept.
let slow = 0;
for (let fast = 1; fast < n; fast++) {
  if (a[fast] !== a[slow]) {
    slow++;
    a[slow] = a[fast];
  }
}
const k = slow + 1;
process.stdout.write(k + "\n" + a.slice(0, k).join(" ") + "\n");
