const lines = require("fs").readFileSync(0, "utf8").split("\n");

var current;
function collect(coins) {
  current = this;
  for (const coin of coins) current.total += coin;
  return () => `${current.name} ${current.total}`;
}

const [n, q] = lines[0].split(" ").map(Number);
const clerks = [];
for (let i = 1; i <= n; i++) {
  const [name, total] = lines[i].trim().split(" ");
  clerks.push({ name, total: Number(total), collect });
}
const reports = [];
const out = [];
for (let i = n + 1; i <= n + q; i++) {
  const p = lines[i].trim().split(" ");
  if (p[0] === "collect") {
    const clerk = clerks[Number(p[1]) - 1];
    reports.push(clerk.collect(p.slice(3).map(Number)));
    out.push(String(clerk.total));
  } else if (p[0] === "show") {
    const report = reports[Number(p[1]) - 1];
    out.push(report());
  } else {
    const clerk = clerks[Number(p[2]) - 1];
    clerk.borrowed = reports[Number(p[1]) - 1];
    out.push(clerk.borrowed());
  }
}
console.log(out.join("\n"));
