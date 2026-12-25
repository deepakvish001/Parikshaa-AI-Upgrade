const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs holds [a, b]. Return [evenings, remaining].
function nightShift(n, k, pairs) {
  const friends = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of pairs) {
    friends[a].push(b);
    friends[b].push(a);
  }
  const degree = new Int32Array(n + 1);
  let leaving = [];
  for (let v = 1; v <= n; v++) {
    degree[v] = friends[v].length;
    if (degree[v] < k) leaving.push(v);
  }
  let evenings = 0;
  let gone = 0;
  while (leaving.length) {
    evenings++;
    gone += leaving.length;
    const later = [];
    for (const v of leaving)
      for (const f of friends[v]) {
        degree[f]--;
        if (degree[f] === k - 1) later.push(f);
      }
    leaving = later;
  }
  return [evenings, n - gone];
}

const [n, m, k] = data;
const pairs = [];
for (let i = 0; i < m; i++) pairs.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(nightShift(n, k, pairs).join(" "));
