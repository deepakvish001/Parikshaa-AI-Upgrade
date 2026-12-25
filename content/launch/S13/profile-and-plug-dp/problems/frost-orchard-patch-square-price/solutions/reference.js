const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// The new border, the new number of every old group (-1: it left), and the group of the new tree.
function makeMove(border, j, alive) {
  const raw = border.slice();
  const top = Math.max(...border) + 1;
  const up = raw[j];
  const left = j > 0 ? raw[j - 1] : 0;
  raw[j] = 0;
  const same = [];
  for (let g = 0; g <= top; g++) same.push(g);
  if (alive) {
    if (up) same[up] = top;
    if (left) same[left] = top;
    raw[j] = top;
  }
  const name = new Array(top + 1).fill(-1);
  name[0] = 0;
  let used = 1;
  const after = raw.map((g) => {
    if (name[same[g]] < 0) name[same[g]] = used++;
    return name[same[g]];
  });
  const to = [];
  for (let g = 0; g < top; g++) to.push(name[same[g]]);
  return { after, key: after.join(""), to, fresh: alive ? name[top] : 0, size: used };
}

const timesMod = (a, b) => Number((BigInt(a) * BigInt(b)) % BigInt(MOD));

// Return the expected money modulo 998244353.
function expectedIncome(r, c, crates, survive) {
  let inverse = 1;
  let base = 100;
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) inverse = timesMod(inverse, base);
    base = timesMod(base, base);
  }
  // table[a][b] = expected product of the crates of groups a and b; group 0 stands for the number 1
  let layer = new Map([["", { border: new Array(c).fill(0), table: [[1]] }]]);
  const plan = new Map();
  let answer = 0;
  let scale = 1;
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const w = crates[i][j];
      const following = new Map();
      let gone = 0;
      for (const [key, { border, table }] of layer) {
        for (let alive = 0; alive < 2; alive++) {
          const chance = alive ? survive[i][j] : 100 - survive[i][j];
          if (chance === 0) continue;
          const id = key + "|" + j + "|" + alive;
          if (!plan.has(id)) plan.set(id, makeMove(border, j, alive === 1));
          const { after, key: newKey, to, fresh, size } = plan.get(id);
          if (!following.has(newKey)) {
            const empty = [];
            for (let a = 0; a < size; a++) empty.push(new Array(size).fill(0));
            following.set(newKey, { border: after, table: empty });
          }
          const now = following.get(newKey).table;
          for (let a = 0; a < to.length; a++) {
            const x = to[a];
            if (x < 0) {
              gone = (gone + chance * table[a][a]) % MOD;
              continue;
            }
            for (let b = 0; b < to.length; b++) {
              const y = to[b];
              if (y >= 0) now[x][y] = (now[x][y] + chance * table[a][b]) % MOD;
            }
          }
          if (alive) {
            for (let b = 0; b < to.length; b++) {
              const y = to[b];
              const extra = (chance * w * table[0][b]) % MOD;
              now[fresh][y] = (now[fresh][y] + extra) % MOD;
              now[y][fresh] = (now[y][fresh] + extra) % MOD;
            }
            now[fresh][fresh] = (now[fresh][fresh] + ((chance * w * table[0][0]) % MOD) * w) % MOD;
          }
        }
      }
      scale = timesMod(scale, inverse);
      answer = (answer + timesMod(gone, scale)) % MOD;
      layer = following;
    }
  }
  let rest = 0;
  for (const { table } of layer.values())
    for (let a = 1; a < table.length; a++) rest = (rest + table[a][a]) % MOD;
  return (answer + timesMod(rest, scale)) % MOD;
}

const [r, c] = data;
const rows = [];
for (let t = 0; t < 2 * r; t++) rows.push(data.slice(2 + t * c, 2 + t * c + c));
console.log(expectedIncome(r, c, rows.slice(0, r), rows.slice(r)));
