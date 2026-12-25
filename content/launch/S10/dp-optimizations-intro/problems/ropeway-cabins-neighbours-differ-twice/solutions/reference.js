const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The two cheapest entries [total, colour, maker] with different keys, among those with item[skip] != banned.
function twoBest(row, key, skip, banned) {
  let first = null, second = null;
  for (const item of row) {
    if (item[skip] === banned) continue;
    if (first === null || item[0] < first[0]) {
      if (first !== null && item[key] !== first[key]) second = first;
      first = item;
    } else if (item[key] !== first[key] && (second === null || item[0] < second[0])) {
      second = item;
    }
  }
  return [first, second].filter((x) => x !== null);
}

// The offers of station i follow those of station i-1 in colour, maker and cost. Return the smallest total or -1.
function cheapestLine(n, count, colour, maker, cost) {
  let row = [];
  let at = 0;
  for (let station = 0; station < n; station++) {
    let top = null, otherColour = [], otherMaker = [];
    if (station > 0 && row.length > 0) {
      top = row[0];
      for (const item of row) if (item[0] < top[0]) top = item;
      otherColour = twoBest(row, 2, 1, top[1]);
      otherMaker = twoBest(row, 1, 2, top[2]);
    }
    const next = [];
    for (let i = at; i < at + count[station]; i++) {
      const c = colour[i], m = maker[i];
      if (station === 0) {
        next.push([cost[i], c, m]);
        continue;
      }
      if (top === null) continue;
      let found = null;
      if (c !== top[1] && m !== top[2]) found = top;
      else if (c === top[1]) found = otherColour.find((x) => x[2] !== m) || null;
      else found = otherMaker.find((x) => x[1] !== c) || null;
      if (found !== null) next.push([found[0] + cost[i], c, m]);
    }
    at += count[station];
    row = next;
  }
  let answer = -1;
  for (const item of row) if (answer < 0 || item[0] < answer) answer = item[0];
  return answer;
}

const n = data[0];
let at = 1;
const count = [], colour = [], maker = [], cost = [];
for (let s = 0; s < n; s++) {
  const size = data[at++];
  count.push(size);
  for (let i = 0; i < size; i++) {
    colour.push(data[at++]);
    maker.push(data[at++]);
    cost.push(data[at++]);
  }
}
console.log(String(cheapestLine(n, count, colour, maker, cost)));
