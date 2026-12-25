const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function kthCrowded(n, k, parent, r) {
  const best = r.map((x) => [x]);
  const answer = new Array(n).fill(-1);
  for (let i = n; i > 0; i--) {
    if (best[i].length >= k) answer[i - 1] = best[i][k - 1];
    if (i > 1) {
      const p = parent[i];
      const both = best[p].concat(best[i]).sort((a, b) => b - a);
      if (both.length > k) both.length = k;
      best[p] = both;
    }
  }
  return answer;
}

const n = data[0];
const k = data[1];
const r = [0, ...data.slice(2, n + 2)];
const parent = [0, 0, ...data.slice(n + 2)];
console.log(kthCrowded(n, k, parent, r).join(" "));
