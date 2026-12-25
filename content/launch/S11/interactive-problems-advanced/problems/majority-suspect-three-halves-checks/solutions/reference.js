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
  const line = [];
  const spare = [];
  for (let tip = 1; tip <= n; tip++) {
    if (line.length && same(tip, line[line.length - 1])) {
      spare.push(tip);
    } else {
      line.push(tip);
      if (spare.length) line.push(spare.pop());
    }
  }
  const candidate = line[line.length - 1];
  while (line.length) {
    const last = line.pop();
    if (last === candidate || same(last, candidate)) {
      if (line.length) line.pop();
      else spare.push(last);
    } else {
      if (!spare.length) return -1;
      spare.pop();
    }
  }
  return spare.length ? candidate : -1;
}

const n = data[0];
names = data.slice(1, n + 1);
limit = Math.floor((3 * n) / 2);
const tip = findTip(n);
console.log(tip === -1 ? -1 : tip >= 1 && tip <= n ? names[tip - 1] : "no such tip");
