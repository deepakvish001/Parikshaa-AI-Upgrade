const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shelves[i][j] is the value on shelf i of aisle j. Return the largest total.
function bestGather(shelves, k) {
  const n = shelves.length;
  const m = shelves[0].length;
  const low = -1e15;
  let best = new Array(n).fill(low);
  const run = new Array(n + 1).fill(0);
  const key = new Array(n);
  const window = new Int32Array(n);
  best[0] = 0;
  for (let j = 0; j < m; j++) {
    for (let i = 0; i < n; i++) run[i + 1] = run[i] + shelves[i][j];
    const next = new Array(n).fill(low);
    for (let down = 0; down < 2; down++) {
      for (let i = 0; i < n; i++) key[i] = down ? best[i] - run[i] : best[i] + run[i + 1];
      let head = 0;
      let tail = 0;
      for (let step = 0; step < n; step++) {
        const leave = down ? step : n - 1 - step;
        while (tail > head && key[window[tail - 1]] <= key[leave]) tail--;
        window[tail++] = leave;
        if (Math.abs(leave - window[head]) > k) head++;
        const value = key[window[head]] + (down ? run[leave + 1] : -run[leave]);
        if (value > next[leave]) next[leave] = value;
      }
    }
    best = next;
  }
  return best[n - 1];
}

const n = data[0];
const m = data[1];
const shelves = [];
for (let i = 0; i < n; i++) shelves.push(data.slice(3 + i * m, 3 + (i + 1) * m));
console.log(String(bestGather(shelves, data[2])));
