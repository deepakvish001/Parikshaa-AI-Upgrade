const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstDays(verified, friendships, questions) {
  const n = verified.length;
  const parent = [], joined = [], size = [], days = [], counts = [];
  for (let i = 0; i <= n; i++) {
    parent.push(i);
    joined.push(0);
    size.push(1);
    days.push([0]);
    counts.push([i === 0 ? 0 : verified[i - 1]]);
  }
  const firstAtLeast = (v, x) => {
    let lo = 0, hi = v.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (v[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  friendships.forEach(([p, r], i) => {
    let a = p, b = r;
    while (parent[a] !== a) a = parent[a];
    while (parent[b] !== b) b = parent[b];
    if (a === b) return;
    if (size[a] < size[b]) [a, b] = [b, a];
    parent[b] = a;
    joined[b] = i + 1;
    size[a] += size[b];
    days[a].push(i + 1);
    counts[a].push(counts[a][counts[a].length - 1] + counts[b][counts[b].length - 1]);
  });
  return questions.map(([u, s]) => {
    let x = u, since = 0;
    while (true) {
      const at = Math.max(firstAtLeast(counts[x], s), firstAtLeast(days[x], since));
      if (at < days[x].length) return days[x][at];
      if (parent[x] === x) return -1;
      since = joined[x];
      x = parent[x];
    }
  });
}

const [n, m, q] = data;
const rest = data.slice(3 + n);
const friendships = [], questions = [];
for (let i = 0; i < m; i++) friendships.push([rest[2 * i], rest[2 * i + 1]]);
for (let i = 0; i < q; i++) questions.push([rest[2 * m + 2 * i], rest[2 * m + 2 * i + 1]]);
console.log(firstDays(data.slice(3, 3 + n), friendships, questions).join("\n"));
