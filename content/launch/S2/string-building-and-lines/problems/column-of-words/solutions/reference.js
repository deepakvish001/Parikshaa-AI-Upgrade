const data = require("fs").readFileSync(0, "utf8").split("\n");

// Column j holds the j-th word of every line that has one, in line order.
// Each word is added to its column once, so lines with few words cost little.
function columns(lines) {
  const cols = [];
  for (const line of lines) {
    const words = line.split(" ").filter((w) => w !== "");
    for (let j = 0; j < words.length; j++) {
      if (j === cols.length) cols.push([words[j]]);
      else cols[j].push(words[j]);
    }
  }
  return cols.map((c) => c.join(" ")).join("\n") + "\n";
}

const n = Number(data[0]);
const lines = [];
for (let k = 0; k < n; k++) {
  const s = 1 + k < data.length ? data[1 + k] : "";
  lines.push(s.replace(/\r$/, ""));
}
process.stdout.write(columns(lines));
