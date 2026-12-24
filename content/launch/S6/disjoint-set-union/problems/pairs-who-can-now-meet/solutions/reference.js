const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// notices[i] is [a, b]. Return the number of pairs after each notice.
function pairCounts(n, notices) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  let pairs = 0;
  const answers = [];
  for (const [a, b] of notices) {
    let ra = root(parent, a);
    let rb = root(parent, b);
    if (ra !== rb) {
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      pairs += size[ra] * size[rb];
      parent[rb] = ra;
      size[ra] += size[rb];
    }
    answers.push(pairs);
  }
  return answers;
}

const n = data[0];
const notices = [];
for (let i = 0; i < data[1]; i++) notices.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(pairCounts(n, notices).join("\n"));
