const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the worst rank possible when at most k pending deals are confirmed.
function worstRank(s, p, k, solved, pen, pending) {
  const needs = [];
  for (let i = 0; i < solved.length; i++) {
    let x = Math.max(0, s - solved[i]);
    if (x > pending[i].length) continue;
    const smallest = pending[i].slice().sort((a, b) => a - b);
    let cost = pen[i];
    for (let j = 0; j < x; j++) cost += smallest[j];
    if (solved[i] + x === s && cost >= p) x++;
    if (x <= smallest.length) needs.push(x);
  }
  needs.sort((a, b) => a - b);
  let rank = 1;
  for (const x of needs) {
    if (x > k) break;
    k -= x;
    rank++;
  }
  return rank;
}

let at = 0;
const next = () => data[at++];
const m = next(), s = next(), p = next(), k = next();
const solved = [], pen = [], pending = [];
for (let i = 0; i < m; i++) {
  solved.push(next());
  pen.push(next());
  const c = next();
  pending.push(data.slice(at, at + c));
  at += c;
}
console.log(worstRank(s, p, k, solved, pen, pending));
