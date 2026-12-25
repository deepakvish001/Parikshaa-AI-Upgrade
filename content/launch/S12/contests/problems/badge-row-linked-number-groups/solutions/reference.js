const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries: array of [l, r], positions from 1. Return the array of scores.
function linkScores(badge, queries) {
  const n = badge.length, q = queries.length;
  const block = Math.max(1, Math.floor(n / Math.sqrt(Math.max(1, q))) + 1);
  const where = queries.map(([l]) => Math.floor((l - 1) / block));
  const order = [...queries.keys()].sort((x, y) => where[x] - where[y] || queries[x][1] - queries[y][1]);
  const answer = new Array(q);
  const present = new Uint8Array(n + 2), length = new Int32Array(n + 2), undo = [];
  let score = 0, lastBlock = -1, right = 0, edge = 0;
  const add = (v, keep) => {
    if (present[v]) return;
    const a = length[v - 1], b = length[v + 1], t = a + b + 1;
    if (keep) undo.push(v, v - a, length[v - a], v + b, length[v + b]);
    present[v] = 1;
    score += t * t - a * a - b * b;
    length[v - a] = t;
    length[v + b] = t;
  };
  for (const i of order) {
    const l = queries[i][0] - 1, r = queries[i][1];
    if (where[i] !== lastBlock) {
      lastBlock = where[i];
      present.fill(0);
      length.fill(0);
      score = 0;
      edge = Math.min(n, (lastBlock + 1) * block);
      right = edge;
    }
    while (right < r) add(badge[right++], false);
    const saved = score;
    for (let p = l; p < Math.min(r, edge); p++) add(badge[p], true);
    answer[i] = score;
    while (undo.length) {
      const oldY = undo.pop(), y = undo.pop(), oldX = undo.pop(), x = undo.pop(), v = undo.pop();
      present[v] = 0;
      length[y] = oldY;
      length[x] = oldX;
    }
    score = saved;
  }
  return answer;
}

const n = data[0], q = data[1];
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[n + 2 + 2 * i], data[n + 3 + 2 * i]]);
console.log(linkScores(data.slice(2, n + 2), queries).join("\n"));
