const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestTrusted(s, t, k, queries) {
  const cap = 2 * s.length + 2;
  const nx = new Int32Array(cap * 26), link = new Int32Array(cap), len = new Int32Array(cap), cnt = new Int32Array(cap);
  let total = 1, last = 0;
  link[0] = -1;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97, cur = total++;
    let p = last;
    len[cur] = len[last] + 1;
    cnt[cur] = 1;
    while (p >= 0 && nx[p * 26 + c] === 0) { nx[p * 26 + c] = cur; p = link[p]; }
    if (p < 0) link[cur] = 0;
    else {
      const q = nx[p * 26 + c];
      if (len[q] === len[p] + 1) link[cur] = q;
      else {
        const clone = total++;
        nx.copyWithin(clone * 26, q * 26, q * 26 + 26);
        link[clone] = link[q];
        len[clone] = len[p] + 1;
        while (p >= 0 && nx[p * 26 + c] === q) { nx[p * 26 + c] = clone; p = link[p]; }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    last = cur;
  }
  const bucket = new Int32Array(s.length + 2), order = new Int32Array(total), good = new Int32Array(total);
  for (let v = 0; v < total; v++) bucket[len[v]]++;
  for (let i = 1; i < bucket.length; i++) bucket[i] += bucket[i - 1];
  for (let v = 0; v < total; v++) order[--bucket[len[v]]] = v;
  for (let i = total - 1; i > 0; i--) cnt[link[order[i]]] += cnt[order[i]];
  for (let i = 1; i < total; i++) {
    const v = order[i];
    good[v] = cnt[v] >= k ? v : good[link[v]];
  }
  const n = t.length, best = new Int32Array(n), start = new Int32Array(n);
  let state = 0, matched = 0;
  for (let i = 0; i < n; i++) {
    const c = t.charCodeAt(i) - 97;
    while (state && !nx[state * 26 + c]) { state = link[state]; matched = len[state]; }
    if (nx[state * 26 + c]) { state = nx[state * 26 + c]; matched++; }
    best[i] = good[state] === state ? matched : len[good[state]];
    start[i] = i - best[i] + 1;
  }
  const table = [best];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const row = table[table.length - 1], up = new Int32Array(row.length - half);
    for (let i = 0; i < up.length; i++) up[i] = Math.max(row[i], row[i + half]);
    table.push(up);
  }
  return queries.map(([l, r]) => {
    const a = l - 1;
    let lo = a, hi = r;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (start[mid] < a) lo = mid + 1;
      else hi = mid;
    }
    let answer = lo - a;
    if (lo < r) {
      const level = 31 - Math.clz32(r - lo);
      answer = Math.max(answer, table[level][lo], table[level][r - (1 << level)]);
    }
    return answer;
  });
}

const k = Number(data[2]), q = Number(data[3]);
const queries = [];
for (let j = 0; j < q; j++) queries.push([Number(data[4 + 2 * j]), Number(data[5 + 2 * j])]);
console.log(longestTrusted(data[0], data[1], k, queries).join("\n"));
