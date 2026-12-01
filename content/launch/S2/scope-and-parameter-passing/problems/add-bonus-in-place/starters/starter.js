const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Give 5 extra marks to every mark below 40, in the caller's array. Return how many changed.
function addBonus(marks) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const marks = new Array(n);
for (let i = 0; i < n; i++) marks[i] = Number(data[1 + i]);
const changed = addBonus(marks);
process.stdout.write(marks.join(" ") + "\n" + changed + "\n");
