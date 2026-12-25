const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let lostAt = [];
let weight = [];
let firstBy = [];
let manyBy = [];
let asked = 0;
let limit = 0;
let mood = 0;

function ask(x, y) {
  if (++asked > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  let winner;
  if (lostAt[x] === null && lostAt[y] === null) {
    if (weight[x] !== weight[y]) winner = weight[x] > weight[y] ? x : y;
    else winner = mood ? Math.max(x, y) : Math.min(x, y);
    weight[winner] += weight[x + y - winner];
  } else if (lostAt[x] === null || lostAt[y] === null) {
    winner = lostAt[x] === null ? x : y;
  } else {
    winner = lostAt[x] > lostAt[y] ? x : y;
  }
  const loser = x + y - winner;
  if (lostAt[loser] === null) lostAt[loser] = asked;
  if (firstBy[loser] === 0) firstBy[loser] = winner;
  else if (firstBy[loser] !== winner) manyBy[loser] = true;
  return winner;
}

function topTwo(n, c) {
  // TODO: your code here
  return [0, 0];
}

function proved(a, b) {
  const total = lostAt.length - 1;
  if (!(a >= 1 && a <= total && b >= 1 && b <= total && a !== b)) return false;
  let unbeaten = 0;
  let openOnes = 0;
  for (let x = 1; x <= total; x++) {
    if (lostAt[x] === null) unbeaten++;
    if (firstBy[x] === a && !manyBy[x]) openOnes++;
  }
  return unbeaten === 1 && lostAt[a] === null && firstBy[b] === a && !manyBy[b] && openOnes === 1;
}

const n = data[0];
mood = data[1];
const c = [0, ...data.slice(2, 2 + n)];
let total = n;
let sum = 0;
for (let i = 1; i <= n; i++) {
  total += c[i];
  sum += 2 ** c[i];
}
lostAt = new Array(total + 1).fill(null);
weight = new Array(total + 1).fill(1);
firstBy = new Array(total + 1).fill(0);
manyBy = new Array(total + 1).fill(false);
let next = n + 1;
for (let i = 1; i <= n; i++) {
  weight[i] = 2 ** c[i];
  for (let k = 0; k < c[i]; k++, next++) {
    firstBy[next] = i;
    lostAt[next] = mood ? -next : next - total - 1;
  }
}
let height = 0;
while (2 ** height < sum) height++;
limit = n - 1 + height - 1;
const [best, second] = topTwo(n, c);
console.log(proved(best, second) ? "proved" : "not proved");
