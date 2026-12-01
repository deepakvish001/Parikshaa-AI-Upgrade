const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// students: [l, r] pairs; the student is in the hall during [l, r], both minutes included.
function fewestRounds(students) {
  students.sort((x, y) => x[1] - y[1]);
  let last = 0; // minute of the latest round so far (0 means no round yet)
  let rounds = 0;
  for (const [l, r] of students) {
    if (l <= last) continue; // already seen at minute last
    last = r; // the latest moment that still catches this student
    rounds += 1;
  }
  return rounds;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const students = [];
  for (let i = 0; i < n; i++, pos += 2) students.push([Number(data[pos]), Number(data[pos + 1])]);
  out.push(String(fewestRounds(students)));
}
process.stdout.write(out.join("\n") + "\n");
