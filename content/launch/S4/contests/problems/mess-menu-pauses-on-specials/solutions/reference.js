const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(BigInt);

// m, s and every number of a query [l, r, x] are BigInt. Return an array of BigInt answers.
function dishDays(m, s, queries) {
  const upto = (d, x) => (d - d / s + m - x) / m;
  return queries.map(([l, r, x]) => upto(r, x) - upto(l - 1n, x));
}

const [m, s, t] = data;
const queries = [];
for (let i = 0; i < Number(t); i++) queries.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(dishDays(m, s, queries).join("\n"));
