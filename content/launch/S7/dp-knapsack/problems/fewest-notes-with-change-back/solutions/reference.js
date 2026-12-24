const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestNotes(n, x, value) {
  const big = Math.max(...value);
  const back = big * big, limit = x + back;
  const fewest = new Array(limit + 1).fill(Infinity);
  fewest[0] = 0;
  for (const v of value) {
    for (let s = v; s <= limit; s++) fewest[s] = Math.min(fewest[s], fewest[s - v] + 1);
  }
  let answer = Infinity;
  for (let r = 0; r <= back; r++) answer = Math.min(answer, fewest[x + r] + fewest[r]);
  return answer < Infinity ? answer : -1;
}

console.log(fewestNotes(data[0], data[1], data.slice(2)));
