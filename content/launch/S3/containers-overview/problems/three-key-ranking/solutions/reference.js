const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const teams = [];
for (let i = 0; i < n; i++) {
  teams.push({ solved: Number(data[1 + 3 * i]), penalty: Number(data[2 + 3 * i]), name: data[3 + 3 * i] });
}
// More solved first (b - a), then less penalty (a - b), then the name in dictionary order.
// The names are plain lowercase letters, so < compares them the same way as C++ and Java.
teams.sort((a, b) => {
  if (a.solved !== b.solved) return b.solved - a.solved;
  if (a.penalty !== b.penalty) return a.penalty - b.penalty;
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
});
process.stdout.write(teams.map((t) => t.name).join("\n") + "\n");
