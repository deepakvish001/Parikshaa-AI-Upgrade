const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// supply[i] belongs to substation i + 1. Line of day d joins us[d - 1] and vs[d - 1].
function firstDays(supply, us, vs, asksA, asksB, needs) {
  const n = supply.length;
  const m = us.length;
  const q = needs.length;
  const low = new Array(q).fill(0);
  const high = new Array(q).fill(m + 1);
  const group = new Int32Array(n + 1);
  const total = new Float64Array(n + 1);
  const root = (x) => {
    while (group[x] !== x) {
      group[x] = group[group[x]];
      x = group[x];
    }
    return x;
  };
  let waiting = [...needs.keys()];
  while (waiting.length) {
    const check = Array.from({ length: m + 1 }, () => []);
    for (const j of waiting) check[(low[j] + high[j]) >> 1].push(j);
    for (let i = 0; i <= n; i++) group[i] = i;
    for (let i = 1; i <= n; i++) total[i] = supply[i - 1];
    for (let day = 0; day <= m; day++) {
      if (day) {
        const u = root(us[day - 1]);
        const v = root(vs[day - 1]);
        if (u !== v) {
          group[u] = v;
          total[v] += total[u];
        }
      }
      for (const j of check[day]) {
        const x = root(asksA[j]);
        const y = root(asksB[j]);
        const have = total[x] + (x !== y ? total[y] : 0);
        if (have >= needs[j]) high[j] = day;
        else low[j] = day + 1;
      }
    }
    waiting = waiting.filter((j) => low[j] < high[j]);
  }
  return low.map((d) => (d <= m ? d : -1));
}

const [n, m, q] = data;
const us = [];
const vs = [];
const asksA = [];
const asksB = [];
const needs = [];
for (let i = 0; i < m; i++) {
  us.push(data[3 + n + 2 * i]);
  vs.push(data[4 + n + 2 * i]);
}
for (let i = 0; i < q; i++) {
  const at = 3 + n + 2 * m + 3 * i;
  asksA.push(data[at]);
  asksB.push(data[at + 1]);
  needs.push(data[at + 2]);
}
console.log(firstDays(data.slice(3, 3 + n), us, vs, asksA, asksB, needs).join("\n"));
