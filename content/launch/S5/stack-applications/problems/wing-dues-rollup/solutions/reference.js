const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Postorder with our own stack of frames (v, k): v has already handled her first k juniors.
// tot[v] starts as v's own dues and collects the totals of her juniors.
// Totals stay below 2^53, so plain Numbers are exact.
function reportOrder(n, kids, dues, par) {
  const tot = dues.slice();
  const out = [];
  const sv = [1];
  const sk = [0];
  while (sv.length > 0) {
    const top = sv.length - 1;
    const v = sv[top];
    const k = sk[top];
    if (k < kids[v].length) {
      sk[top] = k + 1;
      sv.push(kids[v][k]);
      sk.push(0);
    } else {
      sv.pop();
      sk.pop();
      out.push(v + " " + tot[v]);
      if (v !== 1) tot[par[v]] += tot[v];
    }
  }
  return out;
}

const n = Number(data[0]);
const par = [0, 0];
for (let i = 2; i <= n; i++) par.push(Number(data[i - 1]));
const dues = [0];
for (let i = 1; i <= n; i++) dues.push(Number(data[n - 1 + i]));
const kids = [];
for (let v = 0; v <= n; v++) kids.push([]);
for (let i = 2; i <= n; i++) kids[par[i]].push(i);
process.stdout.write(reportOrder(n, kids, dues, par).join("\n") + "\n");
