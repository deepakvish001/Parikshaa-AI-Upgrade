const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rides[i] = [s, p, e, q, f]. Return the largest total fare.
function bestEarnings(rides) {
  const n = rides.length;
  const marks = [], keys = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const [s, p, e, q] = rides[i];
    marks.push([s - p, s + p, 1, i], [e - q, e + q, 0, i]);
    keys[i] = e + q;
  }
  marks.sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2]);
  keys.sort();
  const tree = new Array(n + 1).fill(0), total = new Array(n).fill(0);
  let answer = 0;
  for (const [, second, isStart, i] of marks) {
    const want = isStart ? second + 1 : second;
    let low = 0, high = n;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (keys[mid] < want) low = mid + 1;
      else high = mid;
    }
    if (isStart) {
      let best = 0;
      for (let at = low; at > 0; at &= at - 1) best = Math.max(best, tree[at]);
      total[i] = best + rides[i][4];
    } else {
      for (let at = low + 1; at <= n; at += at & -at) tree[at] = Math.max(tree[at], total[i]);
      answer = Math.max(answer, total[i]);
    }
  }
  return answer;
}

const rides = [];
for (let i = 0; i < data[0]; i++) rides.push(data.slice(1 + 5 * i, 6 + 5 * i));
console.log(String(bestEarnings(rides)));
