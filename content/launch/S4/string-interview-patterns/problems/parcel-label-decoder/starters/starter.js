const s = require("fs").readFileSync(0, "utf8").split("\n")[0];

function solve(s) {
  // TODO: s is the encoded strip, made of <length>#<word> pieces. Return the list of words.
  return [];
}

const words = solve(s);
process.stdout.write(words.length + "\n" + words.map((w) => w + "\n").join(""));
