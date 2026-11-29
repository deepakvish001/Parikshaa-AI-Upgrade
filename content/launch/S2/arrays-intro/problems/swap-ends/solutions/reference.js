const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Swap the first and the last box. temp keeps a copy of box 0 so it is not lost.
function swapEnds(a) {
  const n = a.length;
  const temp = a[0];
  a[0] = a[n - 1];
  a[n - 1] = temp;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
swapEnds(a);
process.stdout.write(a.join(" ") + "\n");
