const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heavyLog(flight, weight, queries) {
  const n = flight.length;
  const ending = Array.from({ length: n + 1 }, () => []);
  queries.forEach((pair, k) => ending[pair[1]].push(k));
  const top = new Int32Array(n + 1);
  const under = new Int32Array(n + 1);
  const tree = new Int32Array(n + 1);
  const answer = new Array(queries.length);
  let marks = 0;
  for (let i = 1; i <= n; i++) {
    let at = top[flight[i - 1]];
    while (at > 0 && weight[at - 1] < weight[i - 1]) at = under[at];
    under[i] = at;
    top[flight[i - 1]] = i;
    if (at > 0) {
      marks++;
      for (let j = at; j <= n; j += j & -j) tree[j]++;
    }
    for (const k of ending[i]) {
      const l = queries[k][0];
      let before = 0;
      for (let j = l - 1; j > 0; j &= j - 1) before += tree[j];
      answer[k] = i - l + 1 - (marks - before);
    }
  }
  return answer;
}

const n = data[0];
const q = data[1];
const flight = data.slice(2, 2 + n);
const weight = data.slice(2 + n, 2 + 2 * n);
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + 2 * n + 2 * k], data[3 + 2 * n + 2 * k]]);
console.log(heavyLog(flight, weight, queries).join("\n"));
