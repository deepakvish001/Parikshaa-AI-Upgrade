const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

// the expected time until the first word of the group is seen
function firstTime(group, bets) {
  const n = group.length;
  const rows = group.map((j) => [...group.map((i) => bets[j][i]), 1]);
  for (let col = 0; col < n; col++) {
    let at = col;
    while (rows[at][col] === 0) at++;
    [rows[col], rows[at]] = [rows[at], rows[col]];
    const inv = power(rows[col][col], MOD - 2);
    rows[col] = rows[col].map((x) => mul(x, inv));
    for (let i = 0; i < n; i++) {
      const f = rows[i][col];
      if (i === col || f === 0) continue;
      for (let b = col; b <= n; b++) rows[i][b] = (rows[i][b] + mul(MOD - f, rows[col][b])) % MOD;
    }
  }
  return power(rows.reduce((s, row) => (s + row[n]) % MOD, 0), MOD - 2);
}

function expectedFlashes(c, r, words) {
  const k = words.length;
  const weight = [1];
  const longest = Math.max(...words.map((w) => w.length));
  for (let i = 1; i <= longest; i++) weight.push(mul(weight[i - 1], c));
  const bets = words.map(() => new Array(k).fill(0)); // bets[j][i]: ends of word i that are starts of word j
  const inside = new Array(k).fill(0); // the words inside word i
  for (let j = 0; j < k; j++) {
    const w = words[j];
    const size = w.length;
    const back = new Int32Array(size);
    let at = 0;
    for (let i = 1; i < size; i++) {
      while (at && w[at] !== w[i]) at = back[at - 1];
      if (w[at] === w[i]) at++;
      back[i] = at;
    }
    for (let i = 0; i < k; i++) {
      at = 0;
      for (const ch of words[i]) {
        if (at === size) at = back[at - 1];
        while (at && w[at] !== ch) at = back[at - 1];
        if (w[at] === ch) at++;
        if (at === size && i !== j) inside[i] |= 1 << j;
      }
      let total = 0;
      for (; at; at = back[at - 1]) total = (total + weight[at]) % MOD;
      bets[j][i] = total;
    }
  }
  const choose = [];
  for (let a = 0; a <= k; a++) {
    choose.push(new Array(k + 1).fill(0));
    choose[a][0] = 1;
    for (let b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
  }
  let answer = 0;
  const late = k - r + 1; // the r-th smallest time is the late-th largest
  for (let mask = 1; mask < 1 << k; mask++) {
    const members = [];
    for (let i = 0; i < k; i++) if ((mask >> i) & 1) members.push(i);
    const size = members.length;
    if (size < late) continue;
    const time = firstTime(members.filter((i) => !(inside[i] & mask)), bets);
    const part = mul(choose[size - 1][late - 1], time);
    answer = (answer + ((size - late) % 2 ? MOD - part : part)) % MOD;
  }
  return answer;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [c, k, r] = data.slice(0, 3).map(Number);
console.log(expectedFlashes(c, r, data.slice(3, 3 + k)));
