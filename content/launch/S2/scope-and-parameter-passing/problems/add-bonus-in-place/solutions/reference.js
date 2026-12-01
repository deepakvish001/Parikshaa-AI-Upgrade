const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// marks is the caller's array. Decide with the old mark, then change it and count it.
function addBonus(marks) {
  let changed = 0;
  for (let i = 0; i < marks.length; i++) {
    if (marks[i] < 40) {
      marks[i] += 5;
      changed++;
    }
  }
  return changed;
}

const n = Number(data[0]);
const marks = new Array(n);
for (let i = 0; i < n; i++) marks[i] = Number(data[1 + i]);
const changed = addBonus(marks);
process.stdout.write(marks.join(" ") + "\n" + changed + "\n");
