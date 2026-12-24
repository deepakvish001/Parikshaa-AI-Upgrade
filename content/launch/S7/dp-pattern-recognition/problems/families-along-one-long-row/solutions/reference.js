const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seatGuests(n, family, want) {
  const INF = 1000000000;
  let prev = new Array(n + 1).fill(INF);
  for (let j = 0; j < family.length; j++) {
    const cur = new Array(n + 1).fill(INF);
    const same = j > 0 && family[j] === family[j - 1];
    let low = j === 0 ? 0 : INF;
    for (let c = 1; c <= n; c++) {
      if (j > 0 && c >= 2) low = Math.min(low, prev[c - 2]);
      const base = same ? prev[c - 1] : low;
      if (base < INF) cur[c] = base + Math.abs(c - want[j]);
    }
    prev = cur;
  }
  const best = Math.min(...prev);
  return best < INF ? best : -1;
}

const n = data[0];
const m = data[1];
console.log(seatGuests(n, data.slice(2, 2 + m), data.slice(2 + m, 2 + 2 * m)));
