const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Wrong: ignores the links and reads the cards in index order 1, 2, ..., n,
// as if card i were ball i. The cards were shuffled, so the positions come out wrong.
let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  p++; // head, not used
  const x = data[p++];
  const run = [0];
  for (let i = 1; i <= n; i++) run.push(data[p++]);
  p += n; // links, not used
  const found = [];
  for (let i = 1; i <= n; i++) if (run[i] === x) found.push(i);
  out.push([found.length, ...found].join(" "));
}
process.stdout.write(out.join("\n") + "\n");
