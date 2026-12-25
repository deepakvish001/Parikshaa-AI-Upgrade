const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function find(up, v) {
  while (up[v] !== v) {
    up[v] = up[up[v]];
    v = up[v];
  }
  return v;
}

// hostel[i] is the hostel of student i + 1. Return the total after each introduction.
function greetingCounts(n, hostel, a, b) {
  const up = [];
  const size = [];
  const tally = [];
  for (let i = 0; i < n; i++) {
    up.push(i);
    size.push(1);
    tally.push(new Map([[hostel[i], 1]]));
  }
  let pairs = 0;
  const result = [];
  for (let j = 0; j < a.length; j++) {
    let x = find(up, a[j] - 1);
    let y = find(up, b[j] - 1);
    if (x !== y) {
      if (tally[x].size < tally[y].size) [x, y] = [y, x];
      const big = tally[x];
      let same = 0;
      for (const [h, people] of tally[y]) {
        const have = big.get(h) || 0;
        same += have * people;
        big.set(h, have + people);
      }
      pairs += size[x] * size[y] - same;
      size[x] += size[y];
      up[y] = x;
    }
    result.push(2 * pairs);
  }
  return result;
}

const n = data[0];
const m = data[1];
const hostel = data.slice(2, 2 + n);
const a = [];
const b = [];
for (let j = 0; j < m; j++) {
  a.push(data[2 + n + 2 * j]);
  b.push(data[3 + n + 2 * j]);
}
console.log(greetingCounts(n, hostel, a, b).join("\n"));
