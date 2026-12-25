const lines = require("fs").readFileSync(0, "utf8").split("\n");

function readEntry(row) {
  const [name = "guest", room = 100, hour = 21, bag] = row;
  const bags = bag === undefined ? [] : [bag];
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
