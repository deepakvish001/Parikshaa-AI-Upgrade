const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Put ", " before every value except the first one, so nothing comes after the last.
function joinWithCommas(values) {
  const parts = [];
  for (let i = 0; i < values.length; i++) {
    if (i > 0) parts.push(", ");
    parts.push(String(values[i]));
  }
  return parts.join("");
}

const n = Number(data[0]);
const values = [];
for (let i = 0; i < n; i++) values.push(Number(data[1 + i]));
process.stdout.write(joinWithCommas(values) + "\n");
