const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the index of the student with this roll number.
// Return -1 if no student has this roll number.
function findRoll(cls, roll) {
  // TODO: your code here
  return -1;
}

// Return the rank of cls[idx]: 1 + the number of students with strictly more marks.
function rankOf(cls, idx) {
  // TODO: your code here
  return 1;
}

const n = Number(data[0]);
const cls = [];
for (let i = 0; i < n; i++) cls.push({ roll: Number(data[1 + 3 * i]), name: data[2 + 3 * i], marks: Number(data[3 + 3 * i]) });
const pos = 1 + 3 * n;
const q = Number(data[pos]);
const out = [];
for (let k = 0; k < q; k++) {
  const at = findRoll(cls, Number(data[pos + 1 + k]));
  out.push(at === -1 ? "NOT FOUND" : cls[at].name + " " + rankOf(cls, at));
}
process.stdout.write(out.join("\n") + "\n");
