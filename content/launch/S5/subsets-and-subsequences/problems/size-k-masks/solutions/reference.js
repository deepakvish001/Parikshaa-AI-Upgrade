const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// How many of the bits 0 .. n - 1 of mask are 1 (how many students are in the team).
function countBits(mask, n) {
  let ones = 0;
  for (let i = 0; i < n; i++) if ((mask >> i) & 1) ones++;
  return ones;
}

// The mask in decimal, then the name of every student whose bit is 1, from bit 0 up.
function teamLine(mask, names) {
  const parts = [String(mask)];
  for (let i = 0; i < names.length; i++) if ((mask >> i) & 1) parts.push(names[i]);
  return parts.join(" ");
}

const n = Number(data[0]);
const k = Number(data[1]);
const names = data.slice(2, 2 + n);
const lines = [];
// Every mask from 0 to 2^n - 1, the full mask included, is one subset of the students.
for (let mask = 0; mask < 1 << n; mask++) {
  if (countBits(mask, n) === k) lines.push(teamLine(mask, names));
}
lines.push(String(lines.length));
process.stdout.write(lines.join("\n") + "\n");
