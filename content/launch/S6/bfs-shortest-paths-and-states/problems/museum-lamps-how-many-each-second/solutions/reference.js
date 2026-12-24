const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [counts for each second, number of rooms left dark].
function lampsPerSecond(n, passages, chosen) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of passages) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const lit = new Uint8Array(n + 1);
  for (const room of chosen) lit[room] = 1;
  let wave = chosen;
  const counts = [];
  let dark = n;
  while (wave.length > 0) {
    counts.push(wave.length);
    dark -= wave.length;
    const fresh = [];
    for (const u of wave) {
      for (const v of adj[u]) {
        if (!lit[v]) {
          lit[v] = 1;
          fresh.push(v);
        }
      }
    }
    wave = fresh;
  }
  return [counts, dark];
}

const [n, m, k] = data;
const chosen = data.slice(3, 3 + k);
const passages = [];
for (let i = 0; i < m; i++) passages.push([data[3 + k + 2 * i], data[4 + k + 2 * i]]);
const [counts, dark] = lampsPerSecond(n, passages, chosen);
console.log(counts.join(" "));
console.log(dark);
