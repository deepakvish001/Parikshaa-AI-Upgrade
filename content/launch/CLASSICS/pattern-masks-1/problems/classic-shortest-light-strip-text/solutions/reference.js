const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function shorter(a, b) {
  if (a.length !== b.length) return a.length < b.length;
  return a < b;
}

// words are the names. Return the shortest strip that shows them all.
function shortestText(words) {
  const unique = [...new Set(words)].sort();
  const names = unique.filter((a) => !unique.some((b) => a !== b && b.includes(a)));
  const n = names.length;
  const add = names.map((a) =>
    names.map((b) => {
      let k = Math.min(a.length, b.length) - 1;
      while (k > 0 && !a.endsWith(b.slice(0, k))) k--;
      return b.slice(Math.max(k, 0));
    })
  );
  const full = (1 << n) - 1;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(null));
  for (let i = 0; i < n; i++) dp[1 << i][i] = names[i];
  for (let mask = 1; mask < full; mask++) {
    for (let last = 0; last < n; last++) {
      if (dp[mask][last] === null) continue;
      for (let nxt = 0; nxt < n; nxt++) {
        if (!((mask >> nxt) & 1)) {
          const cand = dp[mask][last] + add[last][nxt];
          const cur = dp[mask | (1 << nxt)][nxt];
          if (cur === null || shorter(cand, cur)) dp[mask | (1 << nxt)][nxt] = cand;
        }
      }
    }
  }
  let best = null;
  for (const s of dp[full]) if (s !== null && (best === null || shorter(s, best))) best = s;
  return best;
}

console.log(shortestText(data.slice(1)));
