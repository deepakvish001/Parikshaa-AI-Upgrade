const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The p-th item (from 1) of shelf s (from 1), or -1 when shelf s has fewer than p items.
function itemAt(shelves, s, p) {
  const shelf = shelves[s - 1];
  if (p > shelf.length) return -1;
  return shelf[p - 1];
}

let pos = 0;
const n = Number(data[pos++]);
const shelves = [];
for (let i = 0; i < n; i++) {
  const k = Number(data[pos++]);
  const shelf = [];
  for (let j = 0; j < k; j++) shelf.push(Number(data[pos++]));
  shelves.push(shelf);
}
const q = Number(data[pos++]);
const out = [];
for (let j = 0; j < q; j++) {
  const s = Number(data[pos++]), p = Number(data[pos++]);
  const ans = itemAt(shelves, s, p);
  out.push(ans === -1 ? "OUT" : String(ans));
}
process.stdout.write(out.join("\n") + "\n");
