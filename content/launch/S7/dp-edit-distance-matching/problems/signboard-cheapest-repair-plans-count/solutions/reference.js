const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// returns [cost, number of cheapest plans]
function repairPlans(a, b) {
  const mod = 1000000007;
  const m = b.length;
  const cost = Array.from({ length: m + 1 }, (_, j) => j);
  const ways = new Array(m + 1).fill(1);
  for (let i = 1; i <= a.length; i++) {
    let dc = cost[0], dw = ways[0];
    cost[0] = i;
    for (let j = 1; j <= m; j++) {
      const uc = cost[j], uw = ways[j];
      let best = dc + (a[i - 1] !== b[j - 1] ? 1 : 0), total = dw;
      if (uc + 1 < best) { best = uc + 1; total = uw; }
      else if (uc + 1 === best) total += uw;
      const left = cost[j - 1] + 1;
      if (left < best) { best = left; total = ways[j - 1]; }
      else if (left === best) total += ways[j - 1];
      cost[j] = best;
      ways[j] = total % mod;
      dc = uc;
      dw = uw;
    }
  }
  return [cost[m], ways[m]];
}

console.log(repairPlans(words[0], words[1]).join(" "));
