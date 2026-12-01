const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const p = new Float64Array(n);
for (let i = 0; i < n; i++) p[i] = Number(data[1 + i]);
// A typed array sorts by number (not as text); read it from the top, dearest first.
p.sort();
// Every third item from the top, the cheapest of its bill of 3, is free. The total stays under
// 2 * 10^14, exact in a JavaScript number (2^53).
let pay = 0;
for (let i = 0; i < n; i++) {
  if (i % 3 !== 2) pay += p[n - 1 - i];
}
process.stdout.write(pay + "\n");
