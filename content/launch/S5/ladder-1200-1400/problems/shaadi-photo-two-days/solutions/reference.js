const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function fewestPhotoDays(stays) {
  // Sort by the last day; on the same last day, the later first day (shorter stay) first.
  stays.sort((x, y) => (x[1] !== y[1] ? x[1] - y[1] : y[0] - x[0]));
  let p1 = -1, p2 = -1; // the two latest photo days chosen so far, p1 < p2
  let days = 0;
  for (const [a, b] of stays) {
    if (a <= p1) continue;
    if (a <= p2) {
      // Only p2 is inside: add the last day b.
      p1 = p2;
      p2 = b;
      days += 1;
    } else {
      // No photo day inside: add the last two days b - 1 and b.
      p1 = b - 1;
      p2 = b;
      days += 2;
    }
  }
  return days;
}

const n = Number(data[0]);
const stays = [];
for (let i = 0; i < n; i++) stays.push([Number(data[1 + 2 * i]), Number(data[2 + 2 * i])]);
console.log(fewestPhotoDays(stays));
