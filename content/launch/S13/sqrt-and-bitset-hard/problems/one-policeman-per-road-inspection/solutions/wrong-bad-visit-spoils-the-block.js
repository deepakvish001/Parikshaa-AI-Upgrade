const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pay[c] belongs to crossing c, roads[i] is road i (index 0 of both is not used); a visit is [l, r]. Return an array.
function guardCosts(n, pay, roads, visits) {
  const m = roads.length - 1, q = visits.length;
  const size = Math.max(1, Math.floor(m / Math.sqrt(1.4 * q)));
  const groups = Array.from({ length: Math.floor(m / size) + 1 }, () => []);
  visits.forEach(([l], x) => groups[Math.floor(l / size)].push(x));
  const answers = new Array(q).fill(-1);
  const up = new Int32Array(n + 1), turn = new Int32Array(n + 1), count = new Int32Array(n + 1);
  const here = new Float64Array(n + 1), there = new Float64Array(n + 1);
  let log = [];
  const join = (i, total) => {
    let [a, b] = roads[i];
    let t = 1;
    while (up[a] !== a) {
      t ^= turn[a];
      a = up[a];
    }
    while (up[b] !== b) {
      t ^= turn[b];
      b = up[b];
    }
    if (a === b) return t ? -1 : total;
    if (count[a] < count[b]) [a, b] = [b, a];
    total -= Math.min(here[a], there[a]) + Math.min(here[b], there[b]);
    up[b] = a;
    turn[b] = t;
    count[a] += count[b];
    here[a] += t ? there[b] : here[b];
    there[a] += t ? here[b] : there[b];
    log.push(b);
    return total + Math.min(here[a], there[a]);
  };
  groups.forEach((group, g) => {
    if (!group.length) return;
    group.sort((x, y) => visits[x][1] - visits[y][1]);
    const end = (g + 1) * size;
    let done = end - 1, total = 0;
    for (let i = 0; i <= n; i++) {
      up[i] = i;
      here[i] = pay[i];
    }
    turn.fill(0);
    count.fill(1);
    there.fill(0);
    for (const x of group) {
      const [l, r] = visits[x];
      while (done < r && total >= 0) total = join(++done, total);
      if (total < 0) break;
      log = [];
      let cost = total;
      for (let i = l; i < end && i <= r && cost >= 0; i++) cost = join(i, cost);
      answers[x] = cost;
      if (cost < 0) total = -1;
      while (log.length) {
        const b = log.pop(), a = up[b];
        count[a] -= count[b];
        here[a] -= turn[b] ? there[b] : here[b];
        there[a] -= turn[b] ? here[b] : there[b];
        up[b] = b;
        turn[b] = 0;
      }
    }
  });
  return answers;
}

const [n, m, q] = data;
let at = 3;
const pay = [0];
for (let i = 0; i < n; i++) pay.push(data[at++]);
const roads = [[0, 0]], visits = [];
for (let i = 0; i < m; i++) roads.push([data[at++], data[at++]]);
for (let i = 0; i < q; i++) visits.push([data[at++], data[at++]]);
console.log(guardCosts(n, pay, roads, visits).join("\n"));
