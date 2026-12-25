const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
function groupByLabel(book) {
  const found = book.reduce((groups, { label, amount }) => {
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(amount);
    return groups;
  }, new Map());
  return new Map([...found].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
}
const q = Number(data[0]);
const list = [];
for (let i = 0; i < q; i++) list.push({ label: data[1 + 2 * i], amount: Number(data[2 + 2 * i]) });
const result = groupByLabel({ reduce: (fn, ...first) => list.reduce((a, b, i) => fn(a, b, i), ...first) });
const entries = result instanceof Map ? [...result] : Object.entries(result);
const out = [String(entries.length)];
for (const [label, amounts] of entries) out.push([label, amounts.reduce((s, x) => s + x, 0), ...amounts].join(" "));
console.log(out.join("\n"));
