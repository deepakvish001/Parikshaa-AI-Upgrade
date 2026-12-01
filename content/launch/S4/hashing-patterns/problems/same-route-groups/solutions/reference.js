const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++];
const groups = new Map();   // signature -> number of commuters with exactly that set of stops
let best = 0;
for (let t = 0; t < n; t++) {
  const k = data[pos++];
  const stops = data.slice(pos, pos + k);
  pos += k;
  // Order and repeats do not matter: sort the distinct stops as numbers, join them with spaces.
  const key = [...new Set(stops)].sort((a, b) => a - b).join(" ");
  const c = (groups.get(key) || 0) + 1;
  groups.set(key, c);
  if (c > best) best = c;
}
process.stdout.write(groups.size + " " + best + "\n");
