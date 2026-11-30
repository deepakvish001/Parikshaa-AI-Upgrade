const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const cnt = new Map();
for (let i = 1; i <= n; i++) {
  const x = Number(data[i]);
  cnt.set(x, (cnt.get(x) || 0) + 1);
}
const fof = new Map();
for (const c of cnt.values()) fof.set(c, (fof.get(c) || 0) + 1);
// Sort the counts as numbers: the default sort would put 10 before 9.
const keys = [...fof.keys()].sort((a, b) => a - b);
const out = keys.map((c) => c + " " + fof.get(c));
process.stdout.write(out.join("\n") + "\n");
