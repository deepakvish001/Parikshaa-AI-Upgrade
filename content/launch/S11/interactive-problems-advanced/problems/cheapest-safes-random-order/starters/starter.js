const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let strength = [];
let used = 0;
let limit = 0;

function ask(i, c) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return c >= strength[i - 1];
}

function cheapestSafes(m, k) {
  // TODO: your code here
  return [];
}

const m = data[0];
const k = data[1];
strength = data.slice(2, 2 + m);
limit = m + 40000;
console.log(cheapestSafes(m, k).join(" "));
