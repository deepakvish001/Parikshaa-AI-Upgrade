const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function runnerUp(n, score) {
  let top = -1;
  let second = -1;
  let count = 0;
  let topCount = 0;
  for (let i = 0; i < n; i++) {
    const x = score[i];
    if (x > top) {
      second = top;
      count = topCount;
      top = x;
      topCount = 1;
    } else if (x === top) {
      topCount++;
    } else if (x > second) {
      second = x;
      count = 1;
    } else if (x === second) {
      count++;
    }
  }
  return [second, second === -1 ? 0 : count];
}

console.log(runnerUp(data[0], data.slice(1)).join(" "));
