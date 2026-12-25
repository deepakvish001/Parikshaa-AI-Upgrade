const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the 1-based start positions of word in tape, left to right.
function patternStarts(tape, word) {
  const m = word.length;
  const pi = new Int32Array(m);
  for (let i = 1; i < m; i++) {
    let k = pi[i - 1];
    while (k > 0 && word[i] !== word[k]) k = pi[k - 1];
    if (word[i] === word[k]) k++;
    pi[i] = k;
  }
  const found = [];
  let j = 0;
  for (let i = 0; i < tape.length; i++) {
    while (j > 0 && tape[i] !== word[j]) j = pi[j - 1];
    if (tape[i] === word[j]) j++;
    if (j === m) {
      found.push(i - m + 2);
      j = pi[j - 1];
    }
  }
  return found;
}

const found = patternStarts(data[0], data[1]);
console.log(found.length);
if (found.length) console.log(found.join(" "));
