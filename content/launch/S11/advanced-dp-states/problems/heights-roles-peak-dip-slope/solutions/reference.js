const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// roles[h - 1] is the role of height h. Return the number of matching orders, mod 1000000007.
function countLineups(n, roles) {
  const mod = 1000000007;
  let ways = new Array(n + 2).fill(0), nxt = new Array(n + 2).fill(0);
  ways[0] = 1;
  let done = 0;
  for (let i = 0; i < n; i++) {
    const role = roles[i];
    nxt.fill(0);
    for (let c = 0; c <= Math.min(i, n - 1); c++) {
      const v = ways[c];
      if (!v) continue;
      if (role === "V" || role === "?") nxt[c + 1] = (nxt[c + 1] + v * (c + 1)) % mod;
      if (role === "S" || role === "?") nxt[c] = (nxt[c] + v * (2 * c + 2)) % mod;
      if (role === "P" || role === "?") {
        if (c) nxt[c - 1] = (nxt[c - 1] + v * (c + 1)) % mod;
        else if (i === n - 1) done = v;
      }
    }
    [ways, nxt] = [nxt, ways];
  }
  return done;
}

console.log(countLineups(Number(data[0]), data[1]));
