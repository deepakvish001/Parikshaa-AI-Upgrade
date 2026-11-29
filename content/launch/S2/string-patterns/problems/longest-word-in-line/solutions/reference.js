const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Strict > keeps the first word when two words are equally long.
function longestWord(line) {
  let best = "";
  for (const w of line.split(" ")) {
    if (w.length > best.length) best = w;
  }
  return best;
}

const best = longestWord(line);
process.stdout.write(best + " " + best.length + "\n");
