const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// requests[i] is [a, b]. Return [answers, number of clubs].
function hallRequests(n, k, requests) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  let clubs = n;
  const answers = [];
  for (const [a, b] of requests) {
    let ra = root(parent, a);
    let rb = root(parent, b);
    if (ra === rb) answers.push("same");
    else if (size[ra] + size[rb] > k) answers.push("full");
    else {
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      parent[rb] = ra;
      size[ra] += size[rb];
      clubs--;
      answers.push("joined");
    }
  }
  return [answers, clubs];
}

const requests = [];
for (let i = 0; i < data[2]; i++) requests.push([data[3 + 2 * i], data[4 + 2 * i]]);
const [answers, clubs] = hallRequests(data[0], data[1], requests);
console.log([...answers, clubs].join("\n"));
