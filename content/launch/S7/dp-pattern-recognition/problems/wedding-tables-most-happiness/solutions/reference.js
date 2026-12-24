const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function happiestSeating(like, s) {
  const n = like.length, size = 1 << n;
  const score = new Array(size).fill(0);
  const people = new Array(size).fill(0);
  for (let mask = 1; mask < size; mask++) {
    const low = 31 - Math.clz32(mask & -mask), rest = mask & (mask - 1);
    people[mask] = people[rest] + 1;
    score[mask] = score[rest];
    for (let j = low + 1; j < n; j++)
      if ((rest >> j) & 1) score[mask] += like[low][j];
  }
  const best = new Array(size).fill(0);
  for (let mask = 1; mask < size; mask++) {
    const first = mask & -mask, others = mask ^ first;
    let top = -Infinity;
    for (let sub = others; ; sub = (sub - 1) & others) {
      const table = sub | first;
      if (people[table] <= s) top = Math.max(top, score[table] + best[mask ^ table]);
      if (sub === 0) break;
    }
    best[mask] = top;
  }
  return best[size - 1];
}

const [n, s] = data;
const like = [];
for (let i = 0; i < n; i++) like.push(data.slice(2 + i * n, 2 + (i + 1) * n));
console.log(happiestSeating(like, s));
