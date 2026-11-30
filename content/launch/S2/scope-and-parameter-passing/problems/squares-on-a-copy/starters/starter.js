const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a NEW array with the square of every value of a. Do not change a.
function squaredCopy(a) {
  const b = new Array(a.length).fill(0);
  // TODO: your code here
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
