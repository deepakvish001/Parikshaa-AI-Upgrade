const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// k NEW arrays, numbered 0..k-1. Each value x joins array x % k, in input order.
function groupByRemainder(v, k) {
  const groups = [];
  for (let r = 0; r < k; r++) groups.push([]);
  for (let i = 0; i < v.length; i++) {
    const x = v[i];
    groups[x % k].push(x);
  }
  return groups;
}

const n = Number(data[0]), k = Number(data[1]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[2 + i]));
const groups = groupByRemainder(v, k);
const out = [];
for (let r = 0; r < k; r++) {
  out.push(r + ": " + (groups[r].length === 0 ? "-" : groups[r].join(" ")));
}
process.stdout.write(out.join("\n") + "\n");
