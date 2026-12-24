const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links holds [u, v]. Return the 1-based number of the first good link, or -1.
function firstBig(n, k, links) {
  const boss = Array.from({ length: n + 1 }, (_, i) => i);
  const people = new Array(n + 1).fill(1);
  const lead = (x) => {
    while (boss[x] !== x) {
      boss[x] = boss[boss[x]];
      x = boss[x];
    }
    return x;
  };
  for (let i = 0; i < links.length; i++) {
    let a = lead(links[i][0]), b = lead(links[i][1]);
    if (a !== b) {
      if (people[a] < people[b]) [a, b] = [b, a];
      boss[b] = a;
      people[a] += people[b];
      if (people[a] >= k) return i + 1;
    }
  }
  return -1;
}

const [n, m, k] = data;
const links = [];
for (let i = 0; i < m; i++) links.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(String(firstBig(n, k, links)));
