const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return { mark, count }: the mark that appears most often, and how many times.
// On a tie, return the smallest such mark.
function mostCommonMark(marks) {
  // TODO: your code here
  return { mark: 0, count: 0 };
}

const n = Number(data[0]);
const marks = new Array(n);
for (let i = 0; i < n; i++) marks[i] = Number(data[1 + i]);
const r = mostCommonMark(marks);
process.stdout.write(r.mark + " " + r.count + "\n");
