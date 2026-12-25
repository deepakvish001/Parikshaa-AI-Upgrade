const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent, title and copies are for sections 1..n (index 0 unused). Return the scores of 1..n.
function sectionScores(n, parent, title, copies) {
  const bag = [];
  for (let v = 0; v <= n; v++) bag.push({ total: new Map(), exact: new Map(), score: 0, above: 0 });
  const answer = new Array(n);
  const add = (s, t, c) => {
    const old = s.total.get(t) || 0;
    const now = old + c;
    s.total.set(t, now);
    if (old > s.score) s.exact.set(old, s.exact.get(old) - 1);
    if (now > s.score) {
      s.exact.set(now, (s.exact.get(now) || 0) + 1);
      if (old <= s.score) s.above++;
    }
    while (s.above > s.score) {
      s.score++;
      s.above -= s.exact.get(s.score) || 0;
      s.exact.delete(s.score);
    }
  };
  for (let v = n; v >= 1; v--) {
    add(bag[v], title[v], copies[v]);
    answer[v - 1] = bag[v].score;
    if (v === 1) break;
    const p = parent[v];
    if (bag[v].total.size > bag[p].total.size) [bag[v], bag[p]] = [bag[p], bag[v]];
    for (const [t, c] of bag[v].total) add(bag[p], t, c);
    bag[v] = null;
  }
  return answer;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const title = [0, ...data.slice(n, 2 * n)];
const copies = [0, ...data.slice(2 * n)];
console.log(sectionScores(n, parent, title, copies).join(" "));
