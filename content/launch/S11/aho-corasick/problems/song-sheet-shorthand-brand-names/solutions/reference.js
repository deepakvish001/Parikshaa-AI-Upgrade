const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countInSong(a, b, words) {
  const MOD = 1000000007;
  const go = [new Array(26).fill(0)];
  const own = [0];
  for (const word of words) {
    let u = 0;
    for (let j = 0; j < word.length; j++) {
      const c = word.charCodeAt(j) - 97;
      if (go[u][c] === 0) {
        go[u][c] = go.length;
        go.push(new Array(26).fill(0));
        own.push(0);
      }
      u = go[u][c];
    }
    own[u]++;
  }
  const size = go.length;
  const fail = new Int32Array(size);
  const order = [0];
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    if (u !== 0) own[u] += own[fail[u]];
    for (let c = 0; c < 26; c++) {
      const v = go[u][c];
      if (v !== 0) {
        fail[v] = u !== 0 ? go[fail[u]][c] : 0;
        order.push(v);
      } else if (u !== 0) {
        go[u][c] = go[fail[u]][c];
      }
    }
  }
  const s = a.length - 1;
  const ends = [null];
  const counts = [null];
  for (let i = 1; i <= s; i++) {
    const end = new Int32Array(size);
    const found = new Int32Array(size);
    for (let x = 0; x < size; x++) {
      if (a[i] === 0) {
        end[x] = go[x][b[i]];
        found[x] = own[end[x]];
      } else {
        const y = ends[a[i]][x];
        end[x] = ends[b[i]][y];
        found[x] = (counts[a[i]][x] + counts[b[i]][y]) % MOD;
      }
    }
    ends.push(end);
    counts.push(found);
  }
  return counts[s][0] % MOD;
}

const s = Number(data[0]);
const a = [0];
const b = [0];
for (let i = 0; i < s; i++) {
  const x = data[2 + 2 * i];
  const y = data[3 + 2 * i];
  a.push(Number(x));
  b.push(x === "0" ? y.charCodeAt(0) - 97 : Number(y));
}
console.log(countInSong(a, b, data.slice(2 + 2 * s)));
