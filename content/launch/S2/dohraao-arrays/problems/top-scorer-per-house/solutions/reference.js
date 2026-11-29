const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// best[k] = index of the top student of house k so far, or -1 while house k has nobody.
// Strict > keeps the first student on a tie.
function topPerHouse(cls, h) {
  const best = new Array(h + 1).fill(-1);
  for (let i = 0; i < cls.length; i++) {
    const house = cls[i].house;
    const pts = cls[i].points;
    if (best[house] === -1 || pts > cls[best[house]].points) best[house] = i;
  }
  return best;
}

function main() {
  let pos = 0;
  const n = Number(data[pos++]);
  const h = Number(data[pos++]);
  const cls = new Array(n);
  for (let i = 0; i < n; i++) {
    cls[i] = { name: data[pos], house: Number(data[pos + 1]), points: Number(data[pos + 2]) };
    pos += 3;
  }
  const best = topPerHouse(cls, h);
  const out = [];
  for (let k = 1; k <= h; k++) {
    const b = best[k];
    out.push(b === -1 ? "NONE" : cls[b].name + " " + cls[b].points);
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
