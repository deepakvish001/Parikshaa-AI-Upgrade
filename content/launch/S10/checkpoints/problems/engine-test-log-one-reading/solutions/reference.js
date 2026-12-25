const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries[k] = [l, r, p], positions from 1. Return an array of true or false.
function checkLog(s, queries) {
  const n = s.length;
  const mods = [67108859, 67108837];
  const h = [new Float64Array(n + 1), new Float64Array(n + 1)];
  const w = [new Float64Array(n + 1), new Float64Array(n + 1)];
  for (let t = 0; t < 2; t++) {
    const base = 300 + Math.floor(Math.random() * 60000000);
    w[t][0] = 1;
    for (let i = 0; i < n; i++) {
      h[t][i + 1] = (h[t][i] * base + s.charCodeAt(i)) % mods[t];
      w[t][i + 1] = (w[t][i] * base) % mods[t];
    }
  }
  const same = (a, b, len) => {
    for (let t = 0; t < 2; t++) {
      const x = h[t][a + len] - h[t][b + len] + ((h[t][b] - h[t][a]) * w[t][len]);
      if (x % mods[t] !== 0) return false;
    }
    return true;
  };
  const nextBad = (i, end, p) => {
    if (i >= end) return end;
    if (s[i] !== s[i + p]) return i;
    let low = 1;
    let high = end - i;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (same(i, i + p, mid)) low = mid;
      else high = mid - 1;
    }
    return i + low;
  };
  return queries.map(([l, r, p]) => {
    const start = l - 1;
    const end = r - p;
    const bad = [];
    let at = start;
    while (bad.length < 3) {
      at = nextBad(at, end, p);
      if (at >= end) break;
      bad.push(at);
      at++;
    }
    if (bad.length === 0) return true;
    if (bad.length === 1) return bad[0] - p < start || bad[0] + 2 * p >= r;
    if (bad.length === 2) return bad[1] === bad[0] + p && s[bad[0]] === s[bad[0] + 2 * p];
    return false;
  });
}

const q = Number(data[1]);
const queries = [];
for (let k = 0; k < q; k++) queries.push([Number(data[3 + 3 * k]), Number(data[4 + 3 * k]), Number(data[5 + 3 * k])]);
console.log(checkLog(data[2], queries).map((ok) => (ok ? "YES" : "NO")).join("\n"));
