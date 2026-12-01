const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Swap the first and the last value of a, in place. With one value, nothing changes.
function swapEnds(a) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
swapEnds(a);
process.stdout.write(a.join(" ") + "\n");
