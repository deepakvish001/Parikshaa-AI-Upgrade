const lines = require("fs").readFileSync(0, "utf8").split("\n");

// The stars split as evenly as possible; an odd star goes to the right side.
function centreLine(line, w) {
  const pad = w - line.length;
  const left = Math.floor(pad / 2);
  const right = pad - left;
  return "*".repeat(left) + line + "*".repeat(right);
}

const [w, t] = lines[0].trim().split(/\s+/).map(Number);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(centreLine(lines[k], w));
}
process.stdout.write(out.join("\n") + "\n");
