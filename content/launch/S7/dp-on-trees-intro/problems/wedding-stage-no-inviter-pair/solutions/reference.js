const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// inviter[i] for i = 2..n, joy[i] for i = 1..n.
function bestStage(n, inviter, joy) {
  const sit = joy.slice();
  const stand = new Array(n + 1).fill(0);
  for (let g = n; g >= 2; g--) {
    const p = inviter[g];
    sit[p] += stand[g];
    stand[p] += Math.max(sit[g], stand[g]);
  }
  return Math.max(sit[1], stand[1]);
}

const n = data[0];
const joy = [0, ...data.slice(1, 1 + n)];
const inviter = [0, 0, ...data.slice(1 + n)];
console.log(bestStage(n, inviter, joy));
