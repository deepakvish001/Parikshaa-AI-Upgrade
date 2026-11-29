const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// marks > total / n is the same as marks * n > total, with no fraction. The values stay below 2^53.
function aboveAverage(names, marks, n) {
  let total = 0;
  for (let i = 0; i < n; i++) total += marks[i];
  const above = [];
  for (let i = 0; i < n; i++) {
    if (marks[i] * n > total) above.push(names[i]);
  }
  return above;
}

function main() {
  const n = Number(data[0]);
  const names = [];
  const marks = [];
  for (let i = 0; i < n; i++) {
    names.push(data[1 + 2 * i]);
    marks.push(Number(data[2 + 2 * i]));
  }
  const above = aboveAverage(names, marks, n);
  process.stdout.write((above.length > 0 ? above.join(" ") : "NONE") + "\n");
}

main();
