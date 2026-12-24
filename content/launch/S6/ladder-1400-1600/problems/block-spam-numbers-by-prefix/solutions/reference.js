const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the fewest rules, or -1.
function fewestRules(spam, good, m) {
  const taken = new Set();
  const rules = new Set();
  for (const number of good) {
    for (let length = 1; length <= number.length; length++) taken.add(number.slice(0, length));
  }
  for (const number of spam) {
    let length = m;
    while (length <= number.length && taken.has(number.slice(0, length))) length++;
    if (length > number.length) return -1;
    rules.add(number.slice(0, length));
  }
  return rules.size;
}

const b = Number(data[0]);
const m = Number(data[2]);
console.log(fewestRules(data.slice(3, 3 + b), data.slice(3 + b), m));
