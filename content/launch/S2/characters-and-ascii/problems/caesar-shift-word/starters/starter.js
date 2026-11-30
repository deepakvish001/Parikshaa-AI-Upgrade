const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const A = "a".charCodeAt(0);

// Return the word s with every letter moved k places forward ('z' goes round to 'a').
function shiftWord(s, k) {
  const res = [];
  // TODO: your code here
  return res.join("");
}

const s = data[0];
const k = Number(data[1]);
process.stdout.write(shiftWord(s, k) + "\n");
