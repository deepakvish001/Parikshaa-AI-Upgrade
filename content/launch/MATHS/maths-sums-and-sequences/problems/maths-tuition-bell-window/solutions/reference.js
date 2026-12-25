const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// how many rings happen at minutes <= x
function ringsUpTo(s, k, x) {
  if (x < s) return 0;
  return Math.floor((x - s) / k) + 1;
}

// the bell rings at s, s+k, s+2k, ... Return the rings in [low, high].
function countBells(s, k, low, high) {
  return ringsUpTo(s, k, high) - ringsUpTo(s, k, low - 1);
}

const [s, k, q] = data;
const answers = [];
for (let i = 0; i < q; i++) answers.push(countBells(s, k, data[3 + 2 * i], data[4 + 2 * i]));
console.log(answers.join("\n"));
