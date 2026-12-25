const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// hides[i] = [r1, p1, r2, p2]. Return a string of 'A' and 'B', or "" if it cannot be done.
function placeSnakes(n, hides) {
  const graph = Array.from({ length: 2 * n }, () => []);
  const groups = new Map();
  const add = (key, literal) => {
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(literal);
  };
  hides.forEach((h, i) => {
    for (let c = 0; c < 2; c++) {
      add(h[2 * c], 2 * i + c);
      add(-h[2 * c + 1], 2 * i + c);
    }
  });
  const imply = (x, y) => {
    graph[x].push(y);
    graph[y ^ 1].push(x ^ 1);
  };
  for (const members of groups.values()) {
    if (members.length < 2) continue;
    let used = -1;
    for (const literal of members) {
      const now = graph.length;
      graph.push([], []);
      imply(literal, now);
      if (used >= 0) {
        imply(used, now);
        imply(used, literal ^ 1);
      }
      used = now;
    }
  }
  const size = graph.length;
  const index = new Int32Array(size), low = new Int32Array(size), comp = new Int32Array(size).fill(-1), edge = new Int32Array(size);
  const stack = [], work = [];
  let timer = 0, comps = 0;
  for (let root = 0; root < size; root++) {
    if (index[root]) continue;
    index[root] = low[root] = ++timer;
    stack.push(root);
    work.push(root);
    while (work.length) {
      const x = work[work.length - 1];
      if (edge[x] < graph[x].length) {
        const y = graph[x][edge[x]++];
        if (!index[y]) {
          index[y] = low[y] = ++timer;
          stack.push(y);
          work.push(y);
        } else if (comp[y] < 0) {
          low[x] = Math.min(low[x], index[y]);
        }
        continue;
      }
      work.pop();
      if (work.length) {
        const up = work[work.length - 1];
        low[up] = Math.min(low[up], low[x]);
      }
      if (low[x] === index[x]) {
        for (;;) {
          const y = stack.pop();
          comp[y] = comps;
          if (y === x) break;
        }
        comps++;
      }
    }
  }
  let answer = "";
  for (let i = 0; i < n; i++) {
    if (comp[2 * i] === comp[2 * i + 1]) return "";
    answer += comp[2 * i] < comp[2 * i + 1] ? "A" : "B";
  }
  return answer;
}

const n = data[0];
const hides = [];
for (let i = 0; i < n; i++) hides.push(data.slice(1 + 4 * i, 5 + 4 * i));
const answer = placeSnakes(n, hides);
console.log(answer ? "YES\n" + answer : "NO");
