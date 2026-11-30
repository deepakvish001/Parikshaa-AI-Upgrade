const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Check from the top band down. Each check needs only the lower edge, because
// a mark that reaches it is already below every band above. >= keeps the edge inside.
function gradeOf(marks) {
  if (marks >= 90) return "A";
  if (marks >= 75) return "B";
  if (marks >= 60) return "C";
  if (marks >= 40) return "D";
  return "F";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const marks = Number(data[1 + k]);
  out.push(gradeOf(marks));
}
process.stdout.write(out.join("\n") + "\n");
