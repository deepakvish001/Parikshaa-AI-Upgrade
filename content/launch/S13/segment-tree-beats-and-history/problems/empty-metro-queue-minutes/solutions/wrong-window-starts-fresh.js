const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// minutes: [l, r, v]. questions: [p, s, e]. Return the answers in the order of the questions.
function emptyMinutes(people, minutes, questions) {
  const n = people.length, m = minutes.length;
  const lists = () => Array.from({ length: n + 2 }, () => []);
  const begin = lists(), stop = lists(), asked = lists();
  minutes.forEach(([l, r], j) => {
    begin[l].push(j);
    stop[r + 1].push(j);
  });
  questions.forEach(([p], i) => asked[p].push(i));
  let size = 1;
  while (size < m) size *= 2;
  const total = new Float64Array(2 * size); // the sum of the block
  const low = new Float64Array(2 * size); // its lowest running total
  const fresh = new Int32Array(2 * size); // lows of the right half not above the lowest of the left half
  // How many running totals of block x are at most limit and at most all earlier ones of the block.
  const lows = (x, limit) => {
    let found = 0;
    while (x < size) {
      if (low[x] > limit) return found;
      x *= 2;
      if (low[x] > limit) {
        limit -= total[x];
        x++;
      } else {
        found += fresh[x >> 1];
      }
    }
    return low[x] <= limit ? found + 1 : found;
  };
  const put = (j, v) => {
    let x = size + j;
    total[x] = low[x] = v;
    for (x >>= 1; x > 0; x >>= 1) {
      total[x] = total[2 * x] + total[2 * x + 1];
      low[x] = Math.min(low[2 * x], total[2 * x] + low[2 * x + 1]);
      fresh[x] = lows(2 * x + 1, low[2 * x] - total[2 * x]);
    }
  };
  let bar = 0; // minus the queue just before the next block
  const walk = (x, lo, hi, s, e) => {
    if (lo > e) return 0;
    if (hi < s) return 0;
    if (lo >= s && hi <= e) {
      const found = lo >= s ? lows(x, bar) : 0;
      bar = Math.min(bar, low[x]) - total[x];
      return found;
    }
    const mid = (lo + hi) >> 1;
    const found = walk(2 * x, lo, mid, s, e);
    return found + walk(2 * x + 1, mid + 1, hi, s, e);
  };
  for (let x = size - 1; x > 0; x--) fresh[x] = lows(2 * x + 1, 0);
  const out = questions.map(() => 0);
  for (let station = 1; station <= n; station++) {
    for (const j of stop[station]) put(j, 0);
    for (const j of begin[station]) put(j, minutes[j][2]);
    for (const i of asked[station]) {
      bar = -people[station - 1];
      out[i] = walk(1, 0, size - 1, questions[i][1] - 1, questions[i][2] - 1);
    }
  }
  return out;
}

const [n, w, d, c, h] = data;
const row = (i) => data.slice(5 + n + 3 * i, 8 + n + 3 * i);
const plan = Array.from({ length: w }, (_, j) => row(j));
const minutes = Array.from({ length: w * d }, (_, j) => plan[j % w]);
const questions = [];
for (let i = 0; i < c; i++) {
  const [p, s, e] = row(w + i);
  for (let j = 0; j < h; j++) questions.push([p + j, s, e]);
}
console.log(emptyMinutes(data.slice(5, 5 + n), minutes, questions).join("\n"));
