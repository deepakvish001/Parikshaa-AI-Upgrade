const lines = require("fs").readFileSync(0, "utf8").split("\n");

const LIMIT = 160;

// Greedy: keep adding words to the current part; a word that does not fit (with its joining space) starts a new part.
function countParts(words) {
  let parts = 1;
  let length = words[0].length;
  for (let i = 1; i < words.length; i++) {
    const w = words[i].length;
    if (length + 1 + w <= LIMIT) {
      length += 1 + w;
    } else {
      parts++;
      length = w;
    }
  }
  return parts;
}

function main() {
  const t = Number(lines[0].trim());
  const out = [];
  for (let k = 1; k <= t; k++) {
    const words = lines[k].replace(/\r$/, "").split(" ").filter((w) => w.length > 0);
    out.push(String(countParts(words)));
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
