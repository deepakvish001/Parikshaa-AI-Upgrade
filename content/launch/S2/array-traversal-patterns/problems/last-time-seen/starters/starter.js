const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the 1-based position of the last reading equal to x, or -1 if x is not in a.
function lastPosition(a, x) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) out.push(lastPosition(a, Number(data[2 + n + k])));
process.stdout.write(out.join("\n") + "\n");
