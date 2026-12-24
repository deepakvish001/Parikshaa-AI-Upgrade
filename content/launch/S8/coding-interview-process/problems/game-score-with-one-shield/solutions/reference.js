const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return one value for each match.
function bestStreaks(points, fee) {
  let plain = 0;
  let shielded = -Infinity;
  const answer = [];
  for (const p of points) {
    const wasPlain = plain;
    plain = Math.max(p, wasPlain + p);
    shielded = Math.max(shielded + p, Math.max(wasPlain, 0) - fee);
    answer.push(Math.max(plain, shielded));
  }
  return answer;
}

console.log(bestStreaks(data.slice(2), data[1]).join(" "));
