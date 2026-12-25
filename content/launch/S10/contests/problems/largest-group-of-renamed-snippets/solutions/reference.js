const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = (1n << 61n) - 1n;
const B = 911382323n;

function reduce(x) {
  const r = (x & M) + (x >> 61n);
  return r >= M ? r - M : r;
}

// Return [size of the largest group, its smallest start position].
function cloneGroup(n, m, code) {
  const prv = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(n).fill(n);
  const last = new Map();
  for (let i = 0; i < n; i++) {
    if (code[i] < 0) continue;
    const p = last.get(code[i]);
    if (p !== undefined) {
      prv[i] = p;
      nxt[p] = i;
    }
    last.set(code[i], i);
  }
  const pw = [1n];
  for (let i = 1; i <= n; i++) pw.push(reduce(pw[i - 1] * B));
  const value = (i, left) => {
    if (code[i] < 0) return n - code[i];
    return prv[i] >= left ? i - prv[i] : 0;
  };
  const times = (v, i) => reduce(BigInt(v) * pw[i]);
  let total = 0n;
  for (let i = 0; i < m; i++) total = (total + times(value(i, 0), i)) % M;
  const groups = new Map();
  for (let left = 0; left + m <= n; left++) {
    const key = reduce(total * pw[n - left]);
    let g = groups.get(key);
    if (g === undefined) {
      g = [0, left + 1];
      groups.set(key, g);
    }
    g[0]++;
    if (left + m === n) break;
    if (code[left] < 0) {
      total = (total + M - times(n - code[left], left)) % M;
    } else {
      const j = nxt[left];
      if (j < left + m) total = (total + M - times(j - left, j)) % M;
    }
    total = (total + times(value(left + m, left + 1), left + m)) % M;
  }
  let best = [0, 0];
  for (const g of groups.values()) {
    if (g[0] > best[0] || (g[0] === best[0] && g[1] < best[1])) best = g;
  }
  return best;
}

console.log(cloneGroup(data[0], data[1], data.slice(2)).join(" "));
