const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s !== "");
const words = data.slice(1, 1 + Number(data[0]));

function readAmounts(words) {
  // TODO: your code here
  return [];
}

const found = readAmounts(words);
console.log([found.length, ...found.map((entry) => `${entry.line} ${entry.amount}`)].join("\n"));
