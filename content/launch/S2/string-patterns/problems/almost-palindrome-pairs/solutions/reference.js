const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// Each mirror pair (i, n - 1 - i) with i < n - 1 - i is looked at once. A pair whose two
// letters differ needs exactly one change; a pair that matches needs none.
function countChanges(w) {
  let changes = 0;
  for (let i = 0, j = w.length - 1; i < j; i++, j--) {
    if (w[i] !== w[j]) changes++;
  }
  return changes;
}

// The same walk, but now we repair each differing pair: the bigger letter becomes the
// smaller one. That is one change per pair, and the smaller letter keeps the word as small
// as possible in dictionary order. The middle letter of an odd word is never touched.
function fixWord(w) {
  const s = w.split("");
  for (let i = 0, j = s.length - 1; i < j; i++, j--) {
    if (s[i] !== s[j]) {
      const small = s[i] < s[j] ? s[i] : s[j];
      s[i] = small;
      s[j] = small;
    }
  }
  return s.join("");
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + k];
  out.push(countChanges(w) + " " + fixWord(w));
}
process.stdout.write(out.join("\n") + "\n");
