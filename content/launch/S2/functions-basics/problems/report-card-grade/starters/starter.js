const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the grade letter for these marks: "A", "B", "C", "D" or "F".
function gradeOf(marks) {
  // TODO: your code here
  return "?";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const marks = Number(data[1 + k]);
  out.push(gradeOf(marks));
}
process.stdout.write(out.join("\n") + "\n");
