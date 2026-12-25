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
  const victims = [[]];
  const heap = [];
  const less = (p, q) => p[0] < q[0] || (p[0] === q[0] && p[1] < q[1]);
  const push = (item) => {
    let i = heap.length;
    heap.push(item);
    while (i > 0 && less(item, heap[(i - 1) >> 1])) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let child = 2 * i + 1;
      if (child + 1 < heap.length && less(heap[child + 1], heap[child])) child++;
      if (!less(heap[child], last)) break;
      heap[i] = heap[child];
      i = child;
    }
    if (heap.length) heap[i] = last;
    return top;
  };
  let at = n + 1;
  for (let i = 1; i <= n; i++) {
    const list = [];
    for (let k = 0; k < c[i]; k++) list.push(at++);
    victims.push(list);
    push([c[i], i]);
  }
  while (heap.length > 1) {
    const [low, x] = pop();
    const [high, y] = pop();
    const winner = ask(x, y);
    victims[winner].push(x + y - winner);
    push([Math.max(low, high) + 1, winner]);
  }
  const champion = heap[0][1];
  let second = victims[champion][0];
  for (let k = 1; k < victims[champion].length; k++) second = ask(second, victims[champion][k]);
  return [champion, second];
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
