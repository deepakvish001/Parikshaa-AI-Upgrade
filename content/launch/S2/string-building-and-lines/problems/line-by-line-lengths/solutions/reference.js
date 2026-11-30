const data = require("fs").readFileSync(0, "utf8").split("\n");

// The length of every line, one per line, then the longest line (the first one on a tie).
function buildReport(lines) {
  const out = [];
  let best = "";
  for (const line of lines) {
    const size = line.length;
    out.push(String(size));
    if (size > best.length) best = line;
  }
  out.push(best);
  return out.join("\n") + "\n";
}

const n = Number(data[0]);
const lines = [];
for (let k = 0; k < n; k++) {
  const s = 1 + k < data.length ? data[1 + k] : "";
  lines.push(s.replace(/\r$/, ""));
}
process.stdout.write(buildReport(lines));
