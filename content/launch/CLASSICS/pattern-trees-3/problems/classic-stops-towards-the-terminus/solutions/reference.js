const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] is the next station after i (0 = none). queries holds pairs [v, k].
function kthStop(n, up, queries) {
  const table = [Int32Array.from(up)];
  for (let j = 1; (1 << j) <= n; j++) {
    const prev = table[j - 1];
    table.push(prev.map((x) => prev[x]));
  }
  const answers = [];
  for (let [v, k] of queries) {
    if (k >= n) {
      answers.push(-1);
      continue;
    }
    for (let j = 0; k >> j > 0; j++) {
      if ((k >> j) & 1) v = table[j][v];
    }
    answers.push(v || -1);
  }
  return answers;
}

const n = data[0];
const q = data[1];
const up = [0, ...data.slice(2, n + 2)];
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[n + 2 + 2 * i], data[n + 3 + 2 * i]]);
console.log(kthStop(n, up, queries).join("\n"));
