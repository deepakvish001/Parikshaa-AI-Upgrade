const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// transformer i has capacity cap[i] and leaves on day out[i].
function spareSizes(cap, out, days, needs) {
  const n = cap.length;
  const items = cap.map((c, i) => [c, out[i]]).sort((a, b) => a[0] - b[0]);
  const leaving = [...items.keys()].sort((a, b) => items[a][1] - items[b][1]);
  const order = [...days.keys()].sort((a, b) => days[a] - days[b]);
  const nxt = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x) => {
    while (nxt[x] !== x) {
      nxt[x] = nxt[nxt[x]];
      x = nxt[x];
    }
    return x;
  };
  const answer = new Array(days.length).fill(-1);
  let gone = 0;
  for (const i of order) {
    while (gone < n && items[leaving[gone]][1] <= days[i]) {
      const p = leaving[gone];
      nxt[p] = p + 1;
      gone++;
    }
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (items[mid][0] < needs[i]) lo = mid + 1;
      else hi = mid;
    }
    const p = find(lo);
    answer[i] = p < n ? items[p][0] : -1;
  }
  return answer;
}

const [n, q] = data;
const rest = data.slice(2 + 2 * n);
const days = [];
const needs = [];
for (let i = 0; i < q; i++) {
  days.push(rest[2 * i]);
  needs.push(rest[2 * i + 1]);
}
console.log(spareSizes(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), days, needs).join("\n"));
