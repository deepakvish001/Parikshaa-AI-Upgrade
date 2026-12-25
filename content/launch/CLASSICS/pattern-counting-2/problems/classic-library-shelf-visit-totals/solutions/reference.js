const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return an array of [total, name], sorted by name.
function visitTotals(n, visits, names) {
  const total = new Map();
  for (let i = 0; i < n; i++) {
    const name = names[i];
    for (let end = 1; end <= name.length; end++) {
      if (end === name.length || name[end] === ".") {
        const prefix = name.slice(0, end);
        total.set(prefix, (total.get(prefix) || 0) + visits[i]);
      }
    }
  }
  return [...total.keys()].sort().map((key) => [total.get(key), key]);
}

const n = Number(data[0]);
const visits = [];
const names = [];
for (let i = 0; i < n; i++) {
  visits.push(Number(data[1 + 2 * i]));
  names.push(data[2 + 2 * i]);
}
console.log(visitTotals(n, visits, names).map((row) => row.join(" ")).join("\n"));
