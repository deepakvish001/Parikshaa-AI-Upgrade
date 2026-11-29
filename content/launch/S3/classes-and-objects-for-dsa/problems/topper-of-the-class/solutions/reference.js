// Keep the first student with the most marks: replace only on strictly more.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let best = { name: data[1], marks: Number(data[2]) };
for (let i = 1; i < n; i++) {
  const marks = Number(data[2 + 2 * i]);
  if (marks > best.marks) best = { name: data[1 + 2 * i], marks };
}
process.stdout.write(best.name + "\n");
