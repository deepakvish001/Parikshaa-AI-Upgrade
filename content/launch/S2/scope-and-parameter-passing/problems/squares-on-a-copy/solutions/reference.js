const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a and the caller's array are the same boxes, so never write into a.
function squaredCopy(a) {
  const b = new Array(a.length);
  for (let i = 0; i < a.length; i++) b[i] = a[i] * a[i];
  return b;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const lines = [a.join(" ")];
const b = squaredCopy(a);
lines.push(b.join(" "));
lines.push(a.join(" ")); // prove that a did not change
process.stdout.write(lines.join("\n") + "\n");
