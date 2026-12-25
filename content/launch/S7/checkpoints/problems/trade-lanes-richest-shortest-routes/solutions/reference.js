const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes[j] is [u, v, gold]. Return [total, legs, count], or null when there is no voyage.
function bestVoyages(n, lanes) {
  const out = [];
  for (let p = 0; p <= n; p++) out.push([]);
  const waiting = new Array(n + 1).fill(0), best = new Array(n + 1).fill(null);
  const fewest = new Array(n + 1).fill(0), ways = new Array(n + 1).fill(0);
  for (const [u, v, g] of lanes) {
    out[u].push([v, g]);
    waiting[v]++;
  }
  best[1] = 0;
  ways[1] = 1;
  const ready = [];
  for (let p = 1; p <= n; p++) if (!waiting[p]) ready.push(p);
  while (ready.length) {
    const at = ready.pop();
    for (const [v, g] of out[at]) {
      if (best[at] !== null) {
        const coins = best[at] + g, used = fewest[at] + 1;
        if (best[v] === null || coins > best[v] || (coins === best[v] && used < fewest[v])) {
          best[v] = coins;
          fewest[v] = used;
          ways[v] = ways[at];
        } else if (coins === best[v] && used === fewest[v]) {
          ways[v] = (ways[v] + ways[at]) % 1000000007;
        }
      }
      if (--waiting[v] === 0) ready.push(v);
    }
  }
  return best[n] === null ? null : [best[n], fewest[n], ways[n]];
}

const [n, m] = data;
const lanes = [];
for (let j = 0; j < m; j++) lanes.push(data.slice(2 + 3 * j, 5 + 3 * j));
const answer = bestVoyages(n, lanes);
console.log(answer === null ? "NO" : answer.join(" "));
