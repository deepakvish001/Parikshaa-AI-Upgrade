const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = parseInt(data[0], 10);
// key = the letters of the word in sorted order: 2 words are anagrams exactly when their keys are equal
const shelves = new Map();
for (let i = 1; i <= n; i++) {
  const w = data[i];
  const key = w.split("").sort().join("");
  if (!shelves.has(key)) shelves.set(key, []);
  shelves.get(key).push(w);
}
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const groups = [];
for (const g of shelves.values()) groups.push(g.sort(cmp));   // inside a shelf: sorted, repeats kept
groups.sort((a, b) => cmp(a[0], b[0]));                        // shelves ordered by their first (smallest) word
const out = [String(groups.length)];
for (const g of groups) out.push(g.join(" "));
process.stdout.write(out.join("\n") + "\n");
