// diff = tickets of A minus tickets of B; a tie keeps the old leader.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = data[pos++];
  let diff = 0, changes = 0, leader = "-";
  for (let i = 0; i < n; i++) {
    diff += s[i] === "A" ? 1 : -1;
    if (diff === 0) continue;
    const ahead = diff > 0 ? "A" : "B";
    if (leader !== "-" && ahead !== leader) changes++;
    leader = ahead;
  }
  out.push(String(changes));
}
process.stdout.write(out.join("\n") + "\n");
