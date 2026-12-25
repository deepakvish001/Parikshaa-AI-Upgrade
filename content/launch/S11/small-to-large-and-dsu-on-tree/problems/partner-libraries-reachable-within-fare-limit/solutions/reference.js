const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// subject and language are 1-indexed; links is an array of [u, v, w].
function partnerPairs(n, m, q, subject, language, links, limit) {
  const side = n + 1;
  const root = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const members = [];
  const cnt = new Map();
  const add = (key) => cnt.set(key, (cnt.get(key) || 0) + 1);
  const put = (base, x) => {
    add(base + subject[x] * side);
    add(base + language[x]);
    add(base + subject[x] * side + language[x]);
  };
  for (let x = 0; x <= n; x++) {
    root[x] = x;
    members.push([x]);
    if (x > 0) put(x * side * side, x);
  }
  const find = (x) => {
    while (root[x] !== x) {
      root[x] = root[root[x]];
      x = root[x];
    }
    return x;
  };
  links.sort((a, b) => a[2] - b[2]);
  const order = limit.map((_, i) => i).sort((a, b) => limit[a] - limit[b]);
  const answer = new Array(q).fill(0);
  let total = 0;
  let used = 0;
  for (const j of order) {
    while (used < m && links[used][2] <= limit[j]) {
      let a = find(links[used][0]);
      let b = find(links[used][1]);
      used++;
      if (a === b) continue;
      if (size[a] < size[b]) [a, b] = [b, a];
      const base = a * side * side;
      for (const x of members[b]) {
        total += (cnt.get(base + subject[x] * side) || 0) + (cnt.get(base + language[x]) || 0) - (cnt.get(base + subject[x] * side + language[x]) || 0);
      }
      for (const x of members[b]) {
        put(base, x);
        members[a].push(x);
      }
      root[b] = a;
      size[a] += size[b];
    }
    answer[j] = total;
  }
  return answer;
}

const [n, m, q] = data;
const subject = [0, ...data.slice(3, 3 + n)];
const language = [0, ...data.slice(3 + n, 3 + 2 * n)];
const at = 3 + 2 * n;
const links = [];
for (let j = 0; j < m; j++) links.push(data.slice(at + 3 * j, at + 3 * j + 3));
const limit = data.slice(at + 3 * m);
console.log(partnerPairs(n, m, q, subject, language, links, limit).join(" "));
