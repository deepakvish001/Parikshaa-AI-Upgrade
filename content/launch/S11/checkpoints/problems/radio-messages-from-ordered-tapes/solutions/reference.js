const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// tapes are given in order. Return the number of different messages modulo 1000000007.
function countMessages(tapes) {
  const MOD = 1000000007;
  let longest = 0;
  for (const s of tapes) longest = Math.max(longest, s.length);
  const cap = 2 * longest + 2;
  const go = new Int32Array(cap * 26);
  const link = new Int32Array(cap), len = new Int32Array(cap), order = new Int32Array(cap), cnt = new Int32Array(longest + 2);
  const ways = new Array(cap).fill(0), first = new Array(26).fill(0);
  let total = 0;
  for (let i = tapes.length - 1; i >= 0; i--) {
    const tape = tapes[i];
    const n = tape.length;
    let states = 1, last = 0;
    go.fill(0, 0, 26);
    link[0] = -1;
    len[0] = 0;
    for (let at = 0; at < n; at++) {
      const c = tape.charCodeAt(at) - 97, cur = states++;
      go.fill(0, cur * 26, cur * 26 + 26);
      len[cur] = len[last] + 1;
      link[cur] = 0;
      let p = last;
      while (p >= 0 && go[p * 26 + c] === 0) {
        go[p * 26 + c] = cur;
        p = link[p];
      }
      if (p >= 0) {
        const q = go[p * 26 + c];
        if (len[q] === len[p] + 1) {
          link[cur] = q;
        } else {
          const clone = states++;
          go.copyWithin(clone * 26, q * 26, q * 26 + 26);
          len[clone] = len[p] + 1;
          link[clone] = link[q];
          while (p >= 0 && go[p * 26 + c] === q) {
            go[p * 26 + c] = clone;
            p = link[p];
          }
          link[q] = clone;
          link[cur] = clone;
        }
      }
      last = cur;
    }
    cnt.fill(0, 0, n + 1);
    for (let v = 0; v < states; v++) cnt[len[v]]++;
    for (let s = n - 1; s >= 0; s--) cnt[s] += cnt[s + 1];
    for (let v = 0; v < states; v++) order[--cnt[len[v]]] = v;
    for (let at = 0; at < states; at++) {
      const v = order[at];
      let value = 1 + total;
      for (let c = 0; c < 26; c++) {
        const u = go[v * 26 + c];
        if (u !== 0) value += ways[u] - first[c];
      }
      ways[v] = ((value % MOD) + MOD) % MOD;
    }
    for (let c = 0; c < 26; c++) {
      const u = go[c];
      if (u !== 0) {
        total = (total + ways[u] - first[c] + MOD) % MOD;
        first[c] = ways[u];
      }
    }
  }
  return (total + 1) % MOD;
}

console.log(countMessages(data.slice(1, 1 + Number(data[0]))));
