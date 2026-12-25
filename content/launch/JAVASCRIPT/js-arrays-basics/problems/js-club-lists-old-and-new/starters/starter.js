const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write join here.
function join(clubs, c, name) {
  return clubs;
}

const [t, q] = lines[0].split(" ").map(Number);
const versions = [[]];
for (let i = 1; i <= t; i++) versions[0].push(lines[i].trim().split(/\s+/).slice(1));
const out = [];
for (let i = 0; i < q; i++) {
  const p = lines[1 + t + i].trim().split(/\s+/);
  const v = Number(p[1]);
  const c = Number(p[2]);
  let club;
  if (p[0] === "add") {
    const next = join(versions[v], c, p[3]);
    versions.push(next);
    club = next[c - 1];
  } else {
    club = versions[v][c - 1];
  }
  out.push(club.length ? club.join(" ") : "-");
}
console.log(out.join("\n"));
