// Every value is at most 10^6, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
let pos = 1;
// cols[j] collects the j-th item of every row, top to bottom. JavaScript arrays grow with push.
const cols = [];
for (let i = 0; i < r; i++) {
  const length = Number(data[pos++]);
  for (let j = 0; j < length; j++) {
    if (j === cols.length) cols.push([]);
    cols[j].push(data[pos++]);
  }
}
process.stdout.write(cols.map((col) => col.join(" ")).join("\n") + "\n");
