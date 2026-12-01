const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the index of the student with the highest marks.
// On a tie, return the index of the first such student.
function topperIndex(cls) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const cls = [];
for (let i = 0; i < n; i++) cls.push({ name: data[1 + 2 * i], marks: Number(data[2 + 2 * i]) });
const b = topperIndex(cls);
process.stdout.write(cls[b].name + " " + cls[b].marks + "\n");
