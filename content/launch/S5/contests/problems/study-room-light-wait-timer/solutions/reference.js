const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// visit i is from minute s[i] to e[i]. Return the smallest k.
function smallestWait(n, m, s, e) {
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => s[x] - s[y]);
  const gaps = [];
  let end = e[order[0]];
  for (let i = 1; i < n; i++) {
    const v = order[i];
    if (s[v] > end) gaps.push(s[v] - end);
    end = Math.max(end, e[v]);
  }
  gaps.sort((x, y) => y - x);
  return gaps.length >= m ? gaps[m - 1] : 0;
}

const n = data[0];
const m = data[1];
const s = [];
const e = [];
for (let i = 0; i < n; i++) {
  s.push(data[2 + 2 * i]);
  e.push(data[3 + 2 * i]);
}
console.log(smallestWait(n, m, s, e));
