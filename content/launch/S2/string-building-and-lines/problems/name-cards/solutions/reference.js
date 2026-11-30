const lines = require("fs").readFileSync(0, "utf8").split("\n");

// "first last city" becomes "LAST, First (city)".
function makeCard(line) {
  const [first, last, city] = line.trim().split(/\s+/);
  const title = first[0].toUpperCase() + first.slice(1).toLowerCase();
  return last.toUpperCase() + ", " + title + " (" + city + ")";
}

const n = Number(lines[0]);
const out = [];
for (let k = 0; k < n; k++) out.push(makeCard(lines[1 + k].replace(/\r$/, "")));
process.stdout.write(out.join("\n") + "\n");
