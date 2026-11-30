const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Box i holds item number i + 1: people count from 1, boxes from 0.
function printNumbered(a) {
  const n = a.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push((i + 1) + ": " + a[i]);
  }
  process.stdout.write(out.join("\n") + "\n");
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
printNumbered(a);
