const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[0..k-1] are the bags of groups 1..k. Return the row, or [] if impossible.
function arrange(n, k, m, c) {
  const blocks = n - m;
  const half = Math.floor((blocks + 1) / 2);
  let most = 0;
  for (const x of c) most += Math.min(x, half);
  if (blocks < k || most < blocks) return [];
  const own = new Array(k).fill(1);
  let spare = blocks - k;
  for (let g = 0; g < k; g++) {
    const more = Math.min(spare, Math.min(c[g], half) - 1);
    own[g] += more;
    spare -= more;
  }
  const order = own.map((_, g) => g).sort((x, y) => own[y] - own[x]);
  const slot = new Array(blocks);
  let at = 0;
  for (const g of order) {
    for (let i = 0; i < own[g]; i++) {
      slot[at] = g;
      at += 2;
      if (at >= blocks) at = 1;
    }
  }
  const row = [];
  const seen = new Array(k).fill(false);
  for (const g of slot) {
    const len = seen[g] ? 1 : c[g] - own[g] + 1;
    seen[g] = true;
    for (let i = 0; i < len; i++) row.push(g + 1);
  }
  return row;
}

const [n, k, m] = data;
const row = arrange(n, k, m, data.slice(3, 3 + k));
console.log(row.length ? row.join(" ") : "-1");
