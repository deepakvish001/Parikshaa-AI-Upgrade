const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// friends and partners are arrays of pairs [x, y], members count from 1. Return the circle.
function seatCircle(n, friends, partners) {
  const need = n + partners.length;
  const never = n * n;
  const since = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(never)); // 0: friends today
  const known = new Array(n + 1).fill(0);
  for (const [x, y] of friends) {
    since[x][y] = since[y][x] = 0;
    known[x]++;
    known[y]++;
  }
  const meetings = [];
  const todo = Array.from({ length: n }, (_, i) => i + 1);
  const waiting = new Array(n + 1).fill(true);
  while (todo.length > 0) {
    const x = todo.pop();
    waiting[x] = false;
    for (let y = 1; y <= n; y++) {
      if (y === x || since[x][y] !== never || known[x] + known[y] < need) continue;
      meetings.push([x, y]);
      since[x][y] = since[y][x] = meetings.length;
      for (const z of [x, y]) {
        known[z]++;
        if (!waiting[z]) {
          waiting[z] = true;
          todo.push(z);
        }
      }
    }
  }

  const beside = Array.from({ length: n + 1 }, () => []);
  for (const [x, y] of partners) {
    beside[x].push(y);
    beside[y].push(x);
  }
  let circle = [];
  const seated = new Array(n + 1).fill(false);
  for (let start = 1; start <= n; start++) {
    let x = start;
    if (beside[x].length === 2) continue;
    while (x && !seated[x]) {
      seated[x] = true;
      circle.push(x);
      x = beside[x].find((z) => !seated[z]) || 0;
    }
  }

  for (let t = meetings.length; t > 0; t--) {
    let [v, u] = meetings[t - 1];
    let i = circle.indexOf(v);
    if (circle[(i + n - 1) % n] !== u) {
      [u, v] = [v, u];
      i = circle.indexOf(v);
    }
    if (circle[(i + n - 1) % n] !== u) continue;
    circle = circle.slice(i).concat(circle.slice(0, i));
    let j = 0;
    while (since[circle[j]][u] >= t || since[circle[j + 1]][v] >= t || beside[circle[j]].includes(circle[j + 1])) j++;
    circle = circle.slice(0, j + 1).reverse().concat(circle.slice(j + 1));
  }
  return circle;
}

const [n, m, q] = data;
const pairs = [];
for (let i = 0; i < m + q; i++) pairs.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(seatCircle(n, pairs.slice(0, m), pairs.slice(m)).join(" "));
