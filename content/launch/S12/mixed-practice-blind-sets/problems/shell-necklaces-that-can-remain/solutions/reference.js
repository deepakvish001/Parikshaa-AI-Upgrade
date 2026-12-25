const text = require("fs").readFileSync(0, "utf8").trim();

// Return the number of different strings that can be left, modulo 10^9 + 7.
function countNecklaces(s) {
  const MOD = 1000000007;
  const n = s.length;
  const state = new Int32Array(n + 1);
  const parent = new Int32Array(n + 1);
  const letter = new Int32Array(n + 1);
  const child = new Int32Array((n + 1) * 26);
  letter[0] = -1;
  let at = 0;
  let used = 1;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    if (letter[at] === c) {
      at = parent[at];
    } else {
      if (!child[at * 26 + c]) {
        parent[used] = at;
        letter[used] = c;
        child[at * 26 + c] = used++;
      }
      at = child[at * 26 + c];
    }
    state[i + 1] = at;
  }
  const total = new Float64Array(used);
  const stored = new Float64Array(used * 26);
  let ways = 0;
  for (let i = n; i >= 0; i--) {
    const node = state[i];
    ways = (total[node] + (node === state[n] ? 1 : 0)) % MOD;
    if (i) {
      const before = state[i - 1];
      const key = before * 26 + (s.charCodeAt(i - 1) - 97);
      total[before] = (total[before] + ways - stored[key] + MOD) % MOD;
      stored[key] = ways;
    }
  }
  return ways;
}

console.log(String(countNecklaces(text)));
