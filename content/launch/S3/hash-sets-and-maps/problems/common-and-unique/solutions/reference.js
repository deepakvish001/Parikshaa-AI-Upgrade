const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
const sa = new Set(data.slice(2, 2 + n)), sb = new Set(data.slice(2 + n, 2 + n + m));
const both = [], onlyA = [], onlyB = [];
for (const x of sa) (sb.has(x) ? both : onlyA).push(x);
for (const x of sb) if (!sa.has(x)) onlyB.push(x);
// sort() with no comparator compares as strings ("10" < "9"): pass a numeric comparator.
const line = (ids) => [ids.length, ...ids.sort((x, y) => x - y)].join(" ");
process.stdout.write([line(both), line(onlyA), line(onlyB)].join("\n") + "\n");
