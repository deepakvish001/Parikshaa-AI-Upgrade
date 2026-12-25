const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and num[i] are for sections 1..n (index 0 unused). Return the answers of 1..n.
function rangeCounts(n, parent, num) {
  const bag = [];
  for (let v = 0; v <= n; v++) bag.push(new Set());
  const ranges = new Array(n + 1).fill(0);
  const answer = new Array(n).fill(0);
  const add = (v, x) => {
    const s = bag[v];
    if (s.has(x)) return;
    ranges[v] += 1 - (s.has(x - 1) ? 1 : 0) - (s.has(x + 1) ? 1 : 0);
    s.add(x);
  };
  for (let v = n; v >= 1; v--) {
    add(v, num[v]);
    answer[v - 1] = ranges[v];
    if (v === 1) break;
    const p = parent[v];
    if (bag[v].size > bag[p].size) {
      [bag[v], bag[p]] = [bag[p], bag[v]];
      [ranges[v], ranges[p]] = [ranges[p], ranges[v]];
    }
    for (const x of bag[v]) add(p, x);
    bag[v] = null;
  }
  return answer;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const num = [0, ...data.slice(n)];
console.log(rangeCounts(n, parent, num).join(" "));
