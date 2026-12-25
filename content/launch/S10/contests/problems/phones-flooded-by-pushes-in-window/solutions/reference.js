const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function floodedPhones(n, k, d, times, phones, queries) {
  const tree = new Int32Array(n + 1);
  const answer = new Array(queries.length).fill(0);
  const ends = Array.from({ length: n + 1 }, () => []);
  queries.forEach(([l, r], j) => ends[r].push([l, j]));
  const where = new Map();
  const mark = new Map();
  let marked = 0;
  for (let r = 1; r <= n; r++) {
    const phone = phones[r - 1];
    if (!where.has(phone)) where.set(phone, []);
    const mine = where.get(phone);
    mine.push(r);
    if (mine.length >= k) {
      const start = mine[mine.length - k];
      if (times[r - 1] - times[start - 1] <= d) {
        const old = mark.get(phone);
        if (old === undefined) marked++;
        else for (let i = old; i <= n; i += i & -i) tree[i]--;
        mark.set(phone, start);
        for (let i = start; i <= n; i += i & -i) tree[i]++;
      }
    }
    for (const [l, j] of ends[r]) {
      let below = 0;
      for (let i = l - 1; i > 0; i &= i - 1) below += tree[i];
      answer[j] = marked - below;
    }
  }
  return answer;
}

const [n, q, k, d] = data;
const times = [];
const phones = [];
const queries = [];
for (let i = 0; i < n; i++) {
  times.push(data[4 + 2 * i]);
  phones.push(data[5 + 2 * i]);
}
for (let j = 0; j < q; j++) queries.push([data[4 + 2 * n + 2 * j], data[5 + 2 * n + 2 * j]]);
console.log(floodedPhones(n, k, d, times, phones, queries).join("\n"));
