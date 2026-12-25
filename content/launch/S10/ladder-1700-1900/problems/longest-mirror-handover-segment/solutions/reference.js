const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestHandover(s, partner, queries) {
  const m = 2 * s.length + 1;
  const u = new Int32Array(m).fill(26);
  const d = new Int32Array(m).fill(-1);
  const mate = new Int32Array(27).fill(26);
  for (let i = 0; i < 26; i++) mate[i] = partner.charCodeAt(i) - 97;
  for (let i = 0; i < s.length; i++) u[2 * i + 1] = s.charCodeAt(i) - 97;
  let centre = 0;
  let right = 0;
  for (let c = 0; c < m; c++) {
    if (mate[u[c]] !== u[c]) continue;
    let k = c < right ? Math.min(d[2 * centre - c], right - c) : 0;
    while (k < c && c + k + 1 < m && mate[u[c + k + 1]] === u[c - k - 1]) k++;
    d[c] = k;
    if (c + k > right) {
      centre = c;
      right = c + k;
    }
  }
  const tables = [0, 1].map((parity) => {
    const table = [d.filter((_, c) => c % 2 === parity)];
    for (let half = 1; 2 * half <= table[0].length; half *= 2) {
      const old = table[table.length - 1];
      const row = new Int32Array(old.length - half);
      for (let i = 0; i < row.length; i++) row[i] = Math.max(old[i], old[i + half]);
      table.push(row);
    }
    return table;
  });
  return queries.map(([l, r]) => {
    const lo = 2 * l - 2;
    const hi = 2 * r;
    let best = 0;
    for (let parity = 0; parity < 2; parity++) {
      let low = 0;
      let high = (r - l + 1 - parity) >> 1;
      while (low <= high) {
        const mid = (low + high) >> 1;
        const length = parity + 2 * mid;
        let works = length === 0;
        if (!works) {
          const i = (lo + length - parity) >> 1;
          const j = (hi - length - parity) >> 1;
          const h = 31 - Math.clz32(j - i + 1);
          works = Math.max(tables[parity][h][i], tables[parity][h][j - (1 << h) + 1]) >= length;
        }
        if (works) {
          best = Math.max(best, length);
          low = mid + 1;
        } else high = mid - 1;
      }
    }
    return best;
  });
}

const queries = [];
for (let k = 0; k < Number(data[1]); k++) queries.push([Number(data[4 + 2 * k]), Number(data[5 + 2 * k])]);
console.log(longestHandover(data[2], data[3], queries).join("\n"));
