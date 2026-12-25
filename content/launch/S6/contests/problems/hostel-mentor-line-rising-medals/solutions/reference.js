const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// medals[i] and mentor[i] belong to student i, for i = 1..n. Return [length, students].
function risingLine(n, medals, mentor) {
  const line = new Int32Array(n + 1).fill(1);
  let top = 0;
  let students = 0;
  for (let i = 1; i <= n; i++) {
    if (i > 1 && medals[i] > medals[mentor[i]]) line[i] = line[mentor[i]] + 1;
    if (line[i] > top) {
      top = line[i];
      students = 0;
    }
    if (line[i] === top) students++;
  }
  return [top, students];
}

const n = data[0];
const medals = [0, ...data.slice(1, n + 1)];
const mentor = [0, 0, ...data.slice(n + 1)];
console.log(risingLine(n, medals, mentor).join(" "));
