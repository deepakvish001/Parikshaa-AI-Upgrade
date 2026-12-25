const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// crystal[1..n], sale[1..n]; index 0 is not used
function bestTour(n, crystal, sale) {
  const pairs = Array.from({ length: 4096 }, () => []); // end, lowest cut, highest cut, one after the other
  let chain = [];
  for (let i = 1; i <= n; i++) {
    let number = crystal[i];
    let cut = i - 1;
    const fresh = [number, cut];
    for (let j = 0; j < chain.length; j += 2) {
      const wider = chain[j] | crystal[i];
      if (wider === number) continue;
      pairs[number].push(i, chain[j + 1] + 1, cut);
      number = wider;
      cut = chain[j + 1];
      fresh.push(number, cut);
    }
    pairs[number].push(i, 0, cut);
    chain = fresh;
  }
  const best = new Float64Array(n + 1).fill(-1);
  best[0] = 0;
  for (const row of pairs) {
    let block = -1;
    let at = 0;
    let most = -1;
    for (let x = 0; x < row.length; x += 3) {
      const i = row[x];
      if (row[x + 1] !== block) {
        block = at = row[x + 1];
        most = -1;
      }
      for (; at <= row[x + 2]; at++) if (best[at] > most) most = best[at];
      if (most >= 0 && most + sale[i] > best[i]) best[i] = most + sale[i];
    }
  }
  return best[n];
}

const n = data[0];
console.log(String(bestTour(n, [0, ...data.slice(1, n + 1)], [0, ...data.slice(n + 1)])));
