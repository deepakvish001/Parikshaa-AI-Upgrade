const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestAverage(k, words, score) {
  const go = [new Array(6).fill(0)];
  const gain = [0];
  words.forEach((word, i) => {
    let u = 0;
    for (let j = 0; j < word.length; j++) {
      const c = word.charCodeAt(j) - 97;
      if (go[u][c] === 0) {
        go[u][c] = go.length;
        go.push(new Array(6).fill(0));
        gain.push(0);
      }
      u = go[u][c];
    }
    gain[u] += score[i];
  });
  const size = go.length;
  const fail = new Int32Array(size);
  const order = [0];
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    if (u !== 0) gain[u] += gain[fail[u]];
    for (let c = 0; c < k; c++) {
      const v = go[u][c];
      if (v !== 0) {
        fail[v] = u !== 0 ? go[fail[u]][c] : 0;
        order.push(v);
      } else if (u !== 0) {
        go[u][c] = go[fail[u]][c];
      }
    }
  }
  const rows = [new Array(size).fill(0)];
  for (let length = 1; length <= size; length++) {
    const before = rows[length - 1];
    const now = new Array(size).fill(-Infinity);
    for (let u = 0; u < size; u++) {
      if (before[u] === -Infinity) continue;
      for (let c = 0; c < k; c++) {
        const v = go[u][c];
        now[v] = Math.max(now[v], before[u] + gain[v]);
      }
    }
    rows.push(now);
  }
  let p = 0;
  let q = 0;
  for (let v = 0; v < size; v++) {
    const last = rows[size][v];
    if (last === -Infinity) continue;
    let a = 0;
    let b = 0;
    for (let i = 0; i < size; i++) {
      if (rows[i][v] === -Infinity) continue;
      const top = last - rows[i][v];
      const bottom = size - i;
      if (!b || top * b < a * bottom) {
        a = top;
        b = bottom;
      }
    }
    if (!q || a * q > p * b) {
      p = a;
      q = b;
    }
  }
  let x = Math.abs(p);
  let y = q;
  while (x) [x, y] = [y % x, x];
  return [p / y + 0, q / y];
}

const words = [];
const score = [];
for (let i = 2; i < data.length; i += 2) {
  words.push(data[i]);
  score.push(Number(data[i + 1]));
}
console.log(bestAverage(Number(data[0]), words, score).join(" "));
