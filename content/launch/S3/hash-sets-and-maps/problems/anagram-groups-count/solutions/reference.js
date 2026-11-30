const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const cnt = new Map();
let best = 0;
for (let i = 1; i <= n; i++) {
  // Anagrams have the same letters, so they sort to the same key.
  const key = data[i].split("").sort().join("");
  const now = (cnt.get(key) || 0) + 1;
  cnt.set(key, now);
  if (now > best) best = now;
}
process.stdout.write(cnt.size + " " + best + "\n");
