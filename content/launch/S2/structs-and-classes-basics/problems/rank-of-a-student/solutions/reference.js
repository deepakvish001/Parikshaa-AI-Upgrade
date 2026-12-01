const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Index of the student with this roll number, or -1 if there is none.
function findRoll(cls, roll) {
  for (let i = 0; i < cls.length; i++) {
    if (cls[i].roll === roll) return i;
  }
  return -1;
}

// 1 + the number of students with strictly more marks. Equal marks share a rank.
function rankOf(cls, idx) {
  const mine = cls[idx].marks;
  let more = 0;
  for (let j = 0; j < cls.length; j++) {
    if (cls[j].marks > mine) more++;
  }
  return more + 1;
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
