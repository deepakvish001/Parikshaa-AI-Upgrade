const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestBundle(words, fee) {
  let cap = 1;
  for (const word of words) cap += word.length;
  const go = new Int32Array(26 * cap);
  const price = new Int32Array(cap);
  const parent = new Int32Array(cap);
  let size = 1;
  for (let i = 0; i < words.length; i++) {
    let u = 0;
    for (let j = 0; j < words[i].length; j++) {
      const slot = 26 * u + words[i].charCodeAt(j) - 97;
      if (go[slot] === 0) {
        parent[size] = u;
        go[slot] = size++;
      }
      u = go[slot];
    }
    price[u] = fee[i];
  }
  const fail = new Int32Array(size);
  const order = new Int32Array(size);
  const ending = new Array(size).fill(0);
  const inside = new Array(size).fill(0);
  let answer = 0;
  let tail = 1;
  for (let at = 0; at < tail; at++) {
    const u = order[at];
    for (let c = 0; c < 26; c++) {
      const v = go[26 * u + c];
      if (v !== 0) {
        fail[v] = u !== 0 ? go[26 * fail[u] + c] : 0;
        order[tail++] = v;
      } else if (u !== 0) {
        go[26 * u + c] = go[26 * fail[u] + c];
      }
    }
    if (u === 0) continue;
    const p = parent[u];
    const f = fail[u];
    inside[u] = Math.max(inside[p], ending[f]);
    const total = price[u] ? price[u] + inside[p] : 0;
    ending[u] = Math.max(total, ending[f]);
    answer = Math.max(answer, total);
  }
  return answer;
}

const m = Number(data[0]);
const words = [];
const fee = [];
for (let i = 0; i < m; i++) {
  words.push(data[1 + 2 * i]);
  fee.push(Number(data[2 + 2 * i]));
}
console.log(bestBundle(words, fee));
