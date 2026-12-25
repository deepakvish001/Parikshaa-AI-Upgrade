const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs is an array of [a, b]. Return the number of balanced trios.
function sameTrios(n, pairs) {
  const degree = new Array(n + 1).fill(0);
  for (const [a, b] of pairs) {
    degree[a]++;
    degree[b]++;
  }
  let corners = 0;
  for (let v = 1; v <= n; v++) corners += degree[v] * (n - 1 - degree[v]);
  return (n * (n - 1) * (n - 2)) / 6 - corners / 2;
}

const [n, m] = data;
const pairs = [];
for (let i = 0; i < m; i++) pairs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(sameTrios(n, pairs)));
