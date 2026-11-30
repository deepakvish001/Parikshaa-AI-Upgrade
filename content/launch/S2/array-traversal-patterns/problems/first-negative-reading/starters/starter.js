const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the 1-based position of the first reading below 0, or 0 if there is none.
function firstNegative(a) {
  // TODO: your code here
  return -1;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  out.push(firstNegative(a));
}
process.stdout.write(out.join("\n") + "\n");
