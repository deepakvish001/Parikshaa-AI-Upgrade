const s = require("fs").readFileSync(0, "utf8").split("\n")[0];
const n = s.length;
const words = [];
let i = 0;
while (i < n) {
  // The length is the digits from i up to the first '#'. The length itself has no '#',
  // so this '#' is the separator, even if the word after it holds '#' too.
  let j = i;
  while (s[j] !== "#") j++;
  const length = Number(s.slice(i, j));
  // Take exactly `length` characters after the '#', whatever they are.
  words.push(s.slice(j + 1, j + 1 + length));
  i = j + 1 + length;
}
process.stdout.write(words.length + "\n" + words.map((w) => w + "\n").join(""));
