const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries[i] is [L, R, k]. Return the counts.
function countDoses(queries) {
  const sizes = [1, 2];
  while (sizes[sizes.length - 1] <= 1e15) sizes.push(sizes[sizes.length - 1] + sizes[sizes.length - 2]);
  const n = sizes.length;
  const ways = [];
  for (let i = 0; i <= n; i++) {
    ways.push(new Array(41).fill(0));
    ways[i][0] = 1;
  }
  ways[1][1] = 1;
  for (let i = 2; i <= n; i++)
    for (let j = 1; j <= 40; j++) ways[i][j] = ways[i - 1][j] + ways[i - 2][j - 1];
  const upto = (x, need) => {
    if (x <= 0) return 0;
    let i = n - 1;
    while (sizes[i] > x) i--;
    let total = 0;
    while (i >= 0 && need > 0) {
      if (sizes[i] <= x) {
        total += ways[i][need];
        x -= sizes[i];
        need--;
        i -= 2;
      } else {
        i--;
      }
    }
    return total + (need === 0 ? 1 : 0);
  };
  return queries.map(([low, r, k]) => upto(r, k) - upto(low - 1, k));
}

const queries = [];
for (let i = 0; i < data[0]; i++) queries.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(countDoses(queries).join("\n"));
