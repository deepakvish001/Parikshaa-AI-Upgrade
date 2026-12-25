const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Every token is at most k places from its sorted place. Return the sorted array.
function sortNearly(n, k, tokens) {
  // TODO: your code here
  return tokens;
}

const n = data[0];
const k = data[1];
console.log(sortNearly(n, k, data.slice(2, n + 2)).join(" "));
