const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// roster has letters B, P, S, F. Return the length of the shortest block.
function shortestRewrite(roster) {
  const n = roster.length;
  const limit = n / 4;
  const out = { B: 0, P: 0, S: 0, F: 0 };
  for (const c of roster) out[c]++;
  const fits = () => out.B <= limit && out.P <= limit && out.S <= limit && out.F <= limit;
  if (fits()) return 0;
  let best = n;
  let left = 0;
  for (let right = 0; right < n; right++) {
    out[roster[right]]--;
    while (fits()) {
      best = Math.min(best, right - left + 1);
      out[roster[left]]++;
      left++;
    }
  }
  return best;
}

console.log(shortestRewrite(data[0]));
