const lines = require("fs").readFileSync(0, "utf8").split("\n");

function readEntry(row) {
  const [n, r, h, ...bags] = row;
  const name = n || "guest";
  const room = r || 100;
  const hour = h || 21;
  return [name, room, hour, bags];
}

const m = Number(lines[0]);
const out = [];
for (let i = 1; i <= m; i++) {
  const row = lines[i].trim().split(/\s+/).slice(1).map((v, j) => {
    if (v === "?") return undefined;
    return j === 1 || j === 2 ? Number(v) : v;
  });
  const [name, room, hour, bags] = readEntry(row);
  out.push([name, room, hour, bags.length, ...bags].join(" "));
}
console.log(out.join("\n"));
