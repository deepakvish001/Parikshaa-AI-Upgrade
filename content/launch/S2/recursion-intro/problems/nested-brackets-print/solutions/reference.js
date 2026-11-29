const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function brackets(d) {
  // Base case: depth 0 is the empty string, no brackets at all.
  if (d === 0) return "";
  // Leap of faith: brackets(d - 1) is d - 1 nested pairs. Wrap it in one more pair.
  return "(" + brackets(d - 1) + ")";
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(brackets(Number(data[1 + q])));
}
process.stdout.write(out.join("\n") + "\n");
