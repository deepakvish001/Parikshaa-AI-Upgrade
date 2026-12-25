const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let keySize = [];
let lockSize = [];
let used = 0;
let limit = 0;

function ask(i, j) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return Math.sign(keySize[i - 1] - lockSize[j - 1]);
}

function matchKeys(n, m) {
  // TODO: your code here
  return new Array(n).fill(0);
}

const n = data[0];
const m = data[1];
keySize = data.slice(2, 2 + n);
lockSize = data.slice(2 + n, 2 + n + m);
limit = 3 * (n + m) * (32 - Math.clz32(n));
console.log(matchKeys(n, m).join(" "));
