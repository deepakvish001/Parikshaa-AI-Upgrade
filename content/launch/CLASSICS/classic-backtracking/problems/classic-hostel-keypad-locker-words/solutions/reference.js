const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const KEYS = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"];

// digits holds keys 2 to 9. Return all words in dictionary order.
function keypadWords(digits) {
  const words = [];
  const go = (i, word) => {
    if (i === digits.length) {
      words.push(word);
      return;
    }
    for (const letter of KEYS[Number(digits[i])]) go(i + 1, word + letter);
  };
  go(0, "");
  return words;
}

console.log(keypadWords(data[0]).join("\n"));
