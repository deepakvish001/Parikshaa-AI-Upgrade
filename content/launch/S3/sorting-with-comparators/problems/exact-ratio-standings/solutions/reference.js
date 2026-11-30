const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const teams = [];
for (let i = 0; i < n; i++) {
  teams.push({ name: data[1 + 3 * i], w: BigInt(data[2 + 3 * i]), g: BigInt(data[3 + 3 * i]) });
}
// The products reach 10^18, past 2^53, so they are BigInt.
teams.sort((a, b) => {
  const l = a.w * b.g, r = b.w * a.g;
  if (l !== r) return l > r ? -1 : 1;
  if (a.g !== b.g) return a.g > b.g ? -1 : 1;
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
});
process.stdout.write(teams.map((t) => t.name).join("\n") + "\n");
