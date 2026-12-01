const lines = require("fs").readFileSync(0, "utf8").split("\n");

function check(line) {
  // TODO: keep only letters and digits, ignore case. Return "YES" if the line reads the same
  // both ways, else "NO i j" with the 1-based places of the first pair that does not match.
  return "";
}

const t = parseInt(lines[0], 10);
const out = [];
for (let i = 1; i <= t; i++) out.push(check(lines[i].replace(/\r$/, "")));
process.stdout.write(out.join("\n") + "\n");
