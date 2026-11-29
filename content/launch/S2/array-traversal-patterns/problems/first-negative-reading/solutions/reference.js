const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Stop at the first reading below 0. Zero is not negative.
function firstNegative(a) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] < 0) return i + 1;
  }
  return 0;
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
