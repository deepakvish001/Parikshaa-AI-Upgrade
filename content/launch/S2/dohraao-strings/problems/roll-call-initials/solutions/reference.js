const lines = require("fs").readFileSync(0, "utf8").split("\n");

// The last word is the surname; every word before it gives one initial.
function rollCallName(line) {
  const words = line.trim().split(" ");
  let initials = "";
  for (let i = 0; i < words.length - 1; i++) initials += words[i][0].toUpperCase() + ".";
  return words[words.length - 1].toUpperCase() + " " + initials;
}

const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(rollCallName(lines[i]));
process.stdout.write(out.join("\n") + "\n");
