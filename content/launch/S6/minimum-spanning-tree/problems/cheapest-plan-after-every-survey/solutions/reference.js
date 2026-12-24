const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// Each report is [u, v, c]. Return one answer for each report.
function afterReports(n, reports) {
  let kept = [];
  const parent = new Int32Array(n + 1);
  const answers = [];
  for (const road of reports) {
    let at = kept.length;
    while (at > 0 && kept[at - 1][2] > road[2]) at--;
    kept.splice(at, 0, road);
    for (let i = 0; i <= n; i++) parent[i] = i;
    const chosen = [];
    let total = 0;
    for (const e of kept) {
      const a = find(parent, e[0]);
      const b = find(parent, e[1]);
      if (a !== b) {
        parent[a] = b;
        total += e[2];
        chosen.push(e);
      }
    }
    kept = chosen;
    answers.push(kept.length === n - 1 ? total : -1);
  }
  return answers;
}

const [n, q] = data;
const reports = [];
for (let i = 0; i < q; i++) reports.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(afterReports(n, reports).join("\n"));
