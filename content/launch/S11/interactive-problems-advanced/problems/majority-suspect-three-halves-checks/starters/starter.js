const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let names = [];
let used = 0;
let limit = 0;

function same(i, j) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return names[i - 1] === names[j - 1];
}

function findTip(n) {
  // TODO: your code here
  return -1;
}

const n = data[0];
names = data.slice(1, n + 1);
limit = Math.floor((3 * n) / 2);
const tip = findTip(n);
console.log(tip === -1 ? -1 : tip >= 1 && tip <= n ? names[tip - 1] : "no such tip");
