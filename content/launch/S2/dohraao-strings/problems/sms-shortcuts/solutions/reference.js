const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Compare the whole word with every shortcut. Only an exact match is replaced.
function expandWord(w, shorts, fulls) {
  for (let i = 0; i < shorts.length; i++) {
    if (w === shorts[i]) return fulls[i];
  }
  return w;
}

const k = Number(lines[0]);
const shorts = [];
const fulls = [];
for (let i = 1; i <= k; i++) {
  const [a, b] = lines[i].trim().split(" ");
  shorts.push(a);
  fulls.push(b);
}
const words = lines[k + 1].trim().split(" ");
const pieces = words.map((w) => expandWord(w, shorts, fulls));
process.stdout.write(pieces.join(" ") + "\n");
