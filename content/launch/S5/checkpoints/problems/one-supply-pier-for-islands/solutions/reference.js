const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [position, total sailing].
function bestPier(pos, people) {
  const order = pos.map((p, i) => [p, people[i]]).sort((a, b) => a[0] - b[0]);
  const everyone = people.reduce((a, b) => a + b, 0);
  let seen = 0;
  let pier = 0;
  for (const [p, w] of order) {
    seen += w;
    if (2 * seen >= everyone) {
      pier = p;
      break;
    }
  }
  let total = 0;
  for (let i = 0; i < pos.length; i++) total += people[i] * Math.abs(pos[i] - pier);
  return [pier, total];
}

const n = data[0];
console.log(bestPier(data.slice(1, 1 + n), data.slice(1 + n, 1 + 2 * n)).join(" "));
