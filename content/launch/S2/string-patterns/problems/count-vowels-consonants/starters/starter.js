const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if the letter c is a, e, i, o or u, small or capital.
function isVowel(c) {
  // TODO: your code here
  return false;
}

// Return how many letters of w are vowels. Tip: use isVowel.
function countVowels(w) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + k];
  const v = countVowels(w);
  out.push(v + " " + (w.length - v));
}
process.stdout.write(out.join("\n") + "\n");
