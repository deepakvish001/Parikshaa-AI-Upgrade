// Map.get returns undefined for a missing word and never adds a key.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const k = Number(data[2]);
let pos = 3;
const dict = new Map();
for (let i = 0; i < n; i++) {
  dict.set(data[pos], Number(data[pos + 1]));
  pos += 2;
}
const out = [];
for (let j = 0; j < q; j++) {
  const s = dict.get(data[pos + j]);
  out.push(s === undefined ? "unknown" : String(s));
}
const ranked = [...dict.keys()].sort((a, b) => {
  const d = dict.get(b) - dict.get(a);
  if (d !== 0) return d;
  return a < b ? -1 : a > b ? 1 : 0;
});
out.push([String(dict.size), ...ranked.slice(0, k)].join(" "));
process.stdout.write(out.join("\n") + "\n");
