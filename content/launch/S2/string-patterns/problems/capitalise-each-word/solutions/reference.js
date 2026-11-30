const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// A letter starts a word when it is at index 0 or right after a space.
function capitaliseWords(line) {
  const s = line.split("");
  for (let i = 0; i < s.length; i++) {
    if (i === 0 || s[i - 1] === " ") s[i] = s[i].toUpperCase();
  }
  return s.join("");
}

process.stdout.write(capitaliseWords(line) + "\n");
