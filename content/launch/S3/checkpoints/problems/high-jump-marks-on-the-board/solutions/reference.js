const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [number of marks written, last mark].
function boardMarks(n, d, jumps) {
  let count = 1;
  let mark = jumps[0];
  for (let i = 1; i < n; i++) {
    if (jumps[i] - mark >= d) {
      mark = jumps[i];
      count++;
    }
  }
  return [count, mark];
}

const n = data[0];
console.log(boardMarks(n, data[1], data.slice(2, 2 + n)).join(" "));
