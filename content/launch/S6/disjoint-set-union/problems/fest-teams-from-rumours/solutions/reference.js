const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// returns [leader, 1 if x is in the other team than the leader]
function root(parent, odd, x) {
  const path = [];
  while (parent[x] !== x) {
    path.push(x);
    x = parent[x];
  }
  let total = 0;
  for (let i = path.length - 1; i >= 0; i--) {
    total ^= odd[path[i]];
    odd[path[i]] = total;
    parent[path[i]] = x;
  }
  return [x, total];
}

// rumours[i] is [t, a, b]. Return [answers, false rumours, ways].
function teamRumours(n, rumours) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const odd = new Array(n + 1).fill(0);
  let groups = n;
  let bad = 0;
  const answers = [];
  for (const [t, a, b] of rumours) {
    let [ra, pa] = root(parent, odd, a);
    let [rb, pb] = root(parent, odd, b);
    if (t === 3) {
      answers.push(ra !== rb ? "unknown" : pa !== pb ? "different" : "same");
    } else if (ra === rb) {
      if ((pa ^ pb) !== t - 1) bad++;
    } else {
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      parent[rb] = ra;
      odd[rb] = pa ^ pb ^ (t - 1);
      size[ra] += size[rb];
      groups--;
    }
  }
  let ways = 1;
  for (let i = 0; i < groups; i++) ways = (ways * 2) % 1000000007;
  return [answers, bad, ways];
}

const rumours = [];
for (let i = 0; i < data[1]; i++) rumours.push(data.slice(2 + 3 * i, 5 + 3 * i));
const [answers, bad, ways] = teamRumours(data[0], rumours);
console.log([...answers, bad + " " + ways].join("\n"));
