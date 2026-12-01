const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), q = Number(data[1]);
// The key of a word: its 26 letter counts joined with commas, so "1,11" and "11,1" differ.
function keyOf(w) {
  const counts = new Array(26).fill(0);
  for (let i = 0; i < w.length; i++) counts[w.charCodeAt(i) - 97]++;
  return counts.join(",");
}
// seen[key] = how many wall words have that key (repeats count every time).
const seen = new Map();
for (let i = 0; i < n; i++) {
  const key = keyOf(data[2 + i]);
  seen.set(key, (seen.get(key) || 0) + 1);
}
const out = [];
for (let j = 0; j < q; j++) out.push(seen.get(keyOf(data[2 + n + j])) || 0);
process.stdout.write(out.join("\n") + "\n");
