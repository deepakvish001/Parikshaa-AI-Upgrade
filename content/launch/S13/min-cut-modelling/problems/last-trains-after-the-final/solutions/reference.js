const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// seats[1..m]; groups: array of [a, d, w]. Return the largest number of people.
function mostPassengers(m, seats, groups) {
  const here = Array.from({ length: m + 1 }, () => []);
  for (const g of groups) here[g[0]].push(g);
  let best = [0];
  for (let j = m; j >= 1; j--) {
    const size = m - j + 1;
    const nxt = new Array(size + 1).fill(Infinity);
    const step = new Array(size + 3).fill(0);
    for (let k = 0; k < size; k++) {
      nxt[k] = Math.min(nxt[k], best[k] + seats[j]);
      nxt[k + 1] = best[k];
    }
    for (const [, d, w] of here[j]) {
      step[1] += w;
      const full = Math.floor(d / w);
      if (full < size) {
        step[full + 1] += d - full * w - w;
        step[full + 2] -= d - full * w;
      }
    }
    let grow = 0;
    let total = 0;
    for (let k = 1; k <= size; k++) {
      grow += step[k];
      total += grow;
      nxt[k] += total;
    }
    best = nxt;
  }
  return best.reduce((a, b) => Math.min(a, b));
}

const [n, m] = data;
const seats = [0, ...data.slice(2, 2 + m)];
const groups = [];
for (let i = 0; i < n; i++) groups.push(data.slice(2 + m + 3 * i, 5 + m + 3 * i));
console.log(mostPassengers(m, seats, groups));
