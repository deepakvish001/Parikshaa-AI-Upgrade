const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return one valid row as kind numbers 1..m, or [] when none exists.
function buildRow(c, lim) {
  const m = c.length;
  const left = c.slice(), row = [];
  let total = c.reduce((s, x) => s + x, 0);
  for (let i = 0; i < m; i++) if (left[i] > lim[i] * (total - left[i] + 1)) return [];
  let last = -1, run = 0;
  while (total > 0) {
    for (let x = 0; x < m; x++) {
      if (!left[x] || (x === last && run === lim[x])) continue;
      const now = x === last ? run + 1 : 1;
      left[x]--;
      total--;
      let safe = true;
      for (let i = 0; i < m; i++) {
        if (left[i] > lim[i] * (total - left[i] + 1) - (i === x ? now : 0)) safe = false;
      }
      if (safe) {
        row.push(x + 1);
        last = x;
        run = now;
        break;
      }
      left[x]++;
      total++;
    }
  }
  return row;
}

const m = data[0];
const row = buildRow(data.slice(1, 1 + m), data.slice(1 + m, 1 + 2 * m));
console.log(row.length ? row.join(" ") : "-1");
