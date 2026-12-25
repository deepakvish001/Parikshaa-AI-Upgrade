const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs is a list of [a, b]. Return [student, count].
function whoMoves(n, pairs) {
  const degree = new Int32Array(n + 1);
  const alone = new Int32Array(n + 1);
  for (const [a, b] of pairs) {
    degree[a]++;
    degree[b]++;
  }
  for (const [a, b] of pairs) {
    if (degree[b] === 1) alone[a]++;
    if (degree[a] === 1) alone[b]++;
  }
  let best = 1;
  for (let v = 2; v <= n; v++) if (alone[v] > alone[best]) best = v;
  return [best, alone[best]];
}

const n = data[0];
const pairs = [];
for (let i = 0; i < data[1]; i++) pairs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(whoMoves(n, pairs).join(" "));
