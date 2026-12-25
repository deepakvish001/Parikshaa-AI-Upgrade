const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrow i goes from a[i] to b[i]. Return the array of the n answers.
function fewestChips(n, m, t, a, b) {
  const outOf = Array.from({ length: n + 1 }, () => []), into = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    outOf[a[i]].push(b[i]);
    into[b[i]].push(a[i]);
  }
  const hopeless = t + 1;
  const need = new Array(n + 1).fill(hopeless), told = new Array(n + 1).fill(hopeless);
  const low = new Array(n + 1).fill(hopeless), high = new Array(n + 1).fill(hopeless);
  const atHigh = outOf.map((ways) => ways.length);
  const waiting = new Array(n + 1).fill(false);
  need[n] = 0;
  const line = [n];
  for (let head = 0; head < line.length; head++) {
    const to = line[head];
    waiting[to] = false;
    const old = told[to];
    told[to] = need[to];
    for (const square of into[to]) {
      if (square === n) continue;
      low[square] = Math.min(low[square], told[to]);
      if (old === high[square] && --atHigh[square] === 0) {
        high[square] = 0;
        for (const v of outOf[square]) {
          if (told[v] > high[square]) {
            high[square] = told[v];
            atHigh[square] = 0;
          }
          if (told[v] === high[square]) atHigh[square]++;
        }
      }
      const chips = (low[square] + high[square]) >> 1;
      if (chips < need[square]) {
        need[square] = chips;
        if (!waiting[square]) {
          waiting[square] = true;
          line.push(square);
        }
      }
    }
  }
  return need.slice(1).map((x) => (x <= t ? x : -1));
}

const [n, m, t] = data;
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[3 + 2 * i]);
  b.push(data[4 + 2 * i]);
}
console.log(fewestChips(n, m, t, a, b).join(" "));
