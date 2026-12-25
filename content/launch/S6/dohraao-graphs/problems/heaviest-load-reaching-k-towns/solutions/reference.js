const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heaviestLoads(n, roads, questions) {
  const total = 2 * n;
  const group = new Int32Array(total), size = new Int32Array(total).fill(1), limit = new Int32Array(total);
  const above = new Int32Array(total);
  for (let i = 0; i < total; i++) group[i] = above[i] = i;
  const findGroup = (x) => {
    while (group[x] !== x) {
      group[x] = group[group[x]];
      x = group[x];
    }
    return x;
  };
  roads.sort((a, b) => b[2] - a[2]);
  let fresh = n;
  for (const [u, v, w] of roads) {
    const a = findGroup(u - 1), b = findGroup(v - 1);
    if (a !== b) {
      group[a] = group[b] = above[a] = above[b] = fresh;
      size[fresh] = size[a] + size[b];
      limit[fresh] = w;
      fresh++;
    }
  }
  const jumps = [above];
  for (let j = 1; j < 16; j++) {
    const last = jumps[j - 1];
    jumps.push(last.map((x) => last[x]));
  }
  return questions.map(([s, k]) => {
    let x = s - 1;
    for (let j = 15; j >= 0; j--) if (size[jumps[j][x]] < k) x = jumps[j][x];
    return above[x] !== x ? limit[above[x]] : -1;
  });
}

const [n, m, q] = data;
const roads = [], questions = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
for (let i = 0; i < q; i++) questions.push(data.slice(3 + 3 * m + 2 * i, 5 + 3 * m + 2 * i));
console.log(heaviestLoads(n, roads, questions).join("\n"));
