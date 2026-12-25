const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function aislePairs(N, doors, times, rows) {
  const front = [];
  const rear = [];
  let size = 1;
  for (let k = 0; k < doors.length; k++) {
    const t = times[k];
    const a = rows[k];
    if (doors[k] === "F") {
      front.push([t, t + 2 * a]);
      size = Math.max(size, t + 2 * a + 1);
    } else {
      rear.push([t - 2 * a + N + 1, t + N + 1]);
    }
  }
  front.sort((x, y) => x[0] - y[0]);
  rear.sort((x, y) => x[0] - y[0]);
  const tree = new Int32Array(size + 1);
  let total = 0;
  let nxt = 0;
  for (const [limit, low] of rear) {
    while (nxt < front.length && front[nxt][0] <= limit) {
      for (let i = front[nxt][1]; i <= size; i += i & -i) tree[i]++;
      nxt++;
    }
    let below = 0;
    for (let i = Math.min(low - 1, size); i > 0; i -= i & -i) below += tree[i];
    total += nxt - below;
  }
  return total;
}

const m = Number(data[0]);
const N = Number(data[1]);
const doors = [];
const times = [];
const rows = [];
for (let i = 0; i < m; i++) {
  doors.push(data[2 + 3 * i]);
  times.push(Number(data[3 + 3 * i]));
  rows.push(Number(data[4 + 3 * i]));
}
console.log(aislePairs(N, doors, times, rows));
