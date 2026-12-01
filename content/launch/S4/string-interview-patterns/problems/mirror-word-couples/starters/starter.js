const lines = require("fs").readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
// 1 word per line; a blank line is the empty word (so read lines, not tokens)
const words = [];
for (let i = 1; i <= n; i++) words.push((lines[i] === undefined ? "" : lines[i]).replace(/\r$/, ""));
let total = 0;
// TODO: count the ordered pairs (i, j), i != j, for which words[i] + words[j] reads the same backwards
console.log(String(total));
