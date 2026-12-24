const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [friendship number, group size] for each question.
function firstLinked(n, friendships, questions) {
  const never = friendships.length + 1;
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const when = new Array(n + 1).fill(never);
  const grown = new Array(n + 1).fill(0);
  for (let i = 0; i < friendships.length; i++) {
    let [a, b] = friendships[i];
    while (parent[a] !== a) a = parent[a];
    while (parent[b] !== b) b = parent[b];
    if (a === b) continue;
    if (size[a] < size[b]) [a, b] = [b, a];
    parent[b] = a;
    size[a] += size[b];
    when[b] = i + 1;
    grown[b] = size[a];
  }
  return questions.map(([x, y]) => {
    let a = x;
    let b = y;
    let time = 0;
    let group = 1;
    while (a !== b) {
      if (when[a] > when[b]) [a, b] = [b, a];
      if (when[a] === never) return [-1, 0];
      time = when[a];
      group = grown[a];
      a = parent[a];
    }
    return [time, group];
  });
}

const [n, m, p] = data;
const pairs = [];
for (let i = 3; i < data.length; i += 2) pairs.push([data[i], data[i + 1]]);
console.log(firstLinked(n, pairs.slice(0, m), pairs.slice(m, m + p)).map((row) => row.join(" ")).join("\n"));
