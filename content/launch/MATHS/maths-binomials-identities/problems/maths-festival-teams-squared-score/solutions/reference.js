const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;

function totalScores(queries) {
  let top = 0;
  for (const n of queries) top = Math.max(top, n);
  top += 2;
  const bell = [1];
  let row = new Int32Array(top + 1);
  let next = new Int32Array(top + 1);
  row[0] = 1;
  for (let i = 1; i <= top; i++) {
    bell.push(row[i - 1]);
    next[0] = row[i - 1];
    for (let j = 0; j < i; j++) next[j + 1] = (next[j] + row[j]) % M;
    [row, next] = [next, row];
  }
  return queries.map((n) => (((bell[n + 2] - 2 * bell[n + 1]) % M) + M) % M);
}

console.log(totalScores(data.slice(1)).join("\n"));
