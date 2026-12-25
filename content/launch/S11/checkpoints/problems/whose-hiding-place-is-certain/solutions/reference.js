const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs[i] = [a, b] of member i. Return s numbers, or null if impossible.
function certainLockers(n, pairs) {
  const root = new Int32Array(n + 1);
  for (let v = 0; v <= n; v++) root[v] = v;
  const find = (x) => {
    while (root[x] !== x) {
      root[x] = root[root[x]];
      x = root[x];
    }
    return x;
  };
  for (const [a, b] of pairs) {
    const x = find(a), y = find(b);
    if (x !== y) root[x] = y;
  }
  const lockers = new Int32Array(n + 1), members = new Int32Array(n + 1), degree = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) lockers[find(v)]++;
  for (const [a] of pairs) members[find(a)]++;
  for (let v = 1; v <= n; v++) if (members[v] > lockers[v]) return null;
  const near = Array.from({ length: n + 1 }, () => []);
  pairs.forEach(([a, b], i) => {
    near[a].push(i);
    near[b].push(i);
    degree[a]++;
    degree[b]++;
  });
  const answer = new Array(pairs.length).fill(0), done = new Array(pairs.length).fill(false), queue = [];
  for (let v = 1; v <= n; v++) if (degree[v] === 1 && members[find(v)] === lockers[find(v)]) queue.push(v);
  for (let at = 0; at < queue.length; at++) {
    const v = queue[at];
    for (const i of near[v]) {
      if (!done[i]) {
        done[i] = true;
        answer[i] = v;
        const other = pairs[i][0] + pairs[i][1] - v;
        degree[other]--;
        if (degree[other] === 1) queue.push(other);
        break;
      }
    }
  }
  pairs.forEach(([a, b], i) => {
    if (!done[i] && a === b) answer[i] = a;
  });
  return answer;
}

const [n, s] = data;
const pairs = [];
for (let i = 0; i < s; i++) pairs.push([data[2 + 2 * i], data[3 + 2 * i]]);
const answer = certainLockers(n, pairs);
console.log(answer === null ? "-1" : answer.join(" "));
