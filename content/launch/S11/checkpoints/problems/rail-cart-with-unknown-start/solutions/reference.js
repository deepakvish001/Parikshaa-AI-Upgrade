const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d is the list of commands. Return the number of settled blocks.
function countSettled(n, W, d) {
  const walk = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) walk[i + 1] = walk[i] + d[i];
  const high = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  let highHead = 0;
  let highTail = 1;
  let lowHead = 0;
  let lowTail = 1;
  let left = 0;
  let answer = 0;
  for (let r = 1; r <= n; r++) {
    const x = walk[r];
    while (highTail > highHead && walk[high[highTail - 1]] <= x) highTail--;
    high[highTail++] = r;
    while (lowTail > lowHead && walk[low[lowTail - 1]] >= x) lowTail--;
    low[lowTail++] = r;
    while (walk[high[highHead]] - walk[low[lowHead]] >= W) {
      left++;
      if (high[highHead] < left) highHead++;
      if (low[lowHead] < left) lowHead++;
    }
    answer += left;
  }
  return answer;
}

console.log(String(countSettled(data[0], data[1], data.slice(2))));
