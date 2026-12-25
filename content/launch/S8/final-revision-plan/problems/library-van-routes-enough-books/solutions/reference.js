const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let at = heap.length;
  heap.push(item);
  while (at > 0 && heap[(at - 1) >> 1][0] > item[0]) {
    heap[at] = heap[(at - 1) >> 1];
    at = (at - 1) >> 1;
  }
  heap[at] = item;
}

function pop(heap) {
  const top = heap[0], item = heap.pop();
  let at = 0;
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1;
    if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
    if (heap[child][0] >= item[0]) break;
    heap[at] = heap[child];
    at = child;
  }
  if (heap.length) heap[at] = item;
  return top;
}

function findBoss(boss, x) {
  while (boss[x] !== x) {
    boss[x] = boss[boss[x]];
    x = boss[x];
  }
  return x;
}

// routes holds [u, v, t], queries holds [x, need], branches from 1. Return one day per query.
function firstDays(books, routes, queries) {
  const boss = [0], total = [0], waiting = [[]];
  books.forEach((b, i) => {
    boss.push(i + 1);
    total.push(b);
    waiting.push([]);
  });
  const answer = new Array(queries.length).fill(-1);
  queries.forEach(([x, need], i) => {
    if (need <= total[x]) answer[i] = 0;
    else push(waiting[x], [need, i]);
  });
  routes.sort((p, r) => p[2] - r[2]);
  for (const [u, v, day] of routes) {
    let a = findBoss(boss, u), b = findBoss(boss, v);
    if (a === b) continue;
    if (waiting[a].length < waiting[b].length) [a, b] = [b, a];
    boss[b] = a;
    total[a] += total[b];
    for (const item of waiting[b]) push(waiting[a], item);
    waiting[b] = [];
    while (waiting[a].length && waiting[a][0][0] <= total[a]) answer[pop(waiting[a])[1]] = day;
  }
  return answer;
}

const [n, m, q] = data;
let at = 3 + n;
const routes = [], queries = [];
for (let j = 0; j < m; j++, at += 3) routes.push([data[at], data[at + 1], data[at + 2]]);
for (let i = 0; i < q; i++, at += 2) queries.push([data[at], data[at + 1]]);
console.log(firstDays(data.slice(3, 3 + n), routes, queries).join(" "));
