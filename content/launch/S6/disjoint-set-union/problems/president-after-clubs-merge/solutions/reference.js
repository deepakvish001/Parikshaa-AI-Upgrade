const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// news[i] is [1, a, b], [2, x, 0] or [3, x, 0]. Return the answer of each type 2.
function presidents(n, news) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const boss = Array.from({ length: n + 1 }, (_, i) => i);
  const answers = [];
  for (const [t, a, b] of news) {
    let ra = root(parent, a);
    if (t === 1) {
      let rb = root(parent, b);
      if (ra === rb) continue;
      if (size[rb] > size[ra] || (size[rb] === size[ra] && boss[rb] < boss[ra])) [ra, rb] = [rb, ra];
      parent[rb] = ra;
      size[ra] += size[rb];
    } else if (t === 2) {
      answers.push(boss[ra]);
    } else {
      boss[ra] = a;
    }
  }
  return answers;
}

const news = [];
let at = 2;
for (let i = 0; i < data[1]; i++) {
  const t = data[at];
  news.push([t, data[at + 1], t === 1 ? data[at + 2] : 0]);
  at += t === 1 ? 3 : 2;
}
console.log(presidents(data[0], news).join("\n"));
