const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// each report is [len, start, end, best] of one block, in order
function longestStretch(reports) {
  let run = 0;
  let answer = 0;
  for (const [size, start, end, best] of reports) {
    answer = Math.max(answer, run + start, best);
    run = start === size ? run + size : end;
  }
  return answer;
}

const reports = [];
for (let i = 0; i < data[0]; i++) reports.push(data.slice(4 * i + 1, 4 * i + 5));
console.log(longestStretch(reports));
