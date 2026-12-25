const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s !== "");
const words = data.slice(1, 1 + Number(data[0]));

function readAmounts(words) {
  return words
    .map((word) => parseInt(word, 10))
    .filter((amount) => !Number.isNaN(amount))
    .map((amount, i) => ({ line: i + 1, amount }));
}

const found = readAmounts(words);
console.log([found.length, ...found.map((entry) => `${entry.line} ${entry.amount}`)].join("\n"));
