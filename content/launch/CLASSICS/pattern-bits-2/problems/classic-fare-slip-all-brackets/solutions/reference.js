const slip = require("fs").readFileSync(0, "utf8").trim();

// Returns the values as BigInt: they can be larger than 2^53.
function allValues(slip) {
  const parts = slip.match(/\d+|[+*-]/g);
  const nums = parts.filter((_, i) => i % 2 === 0).map(BigInt);
  const signs = parts.filter((_, i) => i % 2 === 1);
  const m = nums.length;
  const table = nums.map(() => new Array(m));
  for (let i = 0; i < m; i++) table[i][i] = [nums[i]];
  for (let width = 2; width <= m; width++) {
    for (let i = 0; i + width <= m; i++) {
      const j = i + width - 1;
      const cell = [];
      for (let k = i; k < j; k++) {
        for (const a of table[i][k]) {
          for (const b of table[k + 1][j]) {
            cell.push(signs[k] === "+" ? a + b : signs[k] === "-" ? a - b : a * b);
          }
        }
      }
      table[i][j] = cell;
    }
  }
  return table[0][m - 1].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

console.log(allValues(slip).join(" "));
