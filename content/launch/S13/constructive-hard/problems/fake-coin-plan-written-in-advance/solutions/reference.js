const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// one row of w numbers (1 left, -1 right, 0 aside) for each coin
function makeRows(n, g, w) {
  let rows = [];
  let groups = Math.floor(n / 3);
  let first = 0;
  let second = 0;
  if (n % 3 === 2 && g === 0) {
    rows = [[1, 1, -1], [0, 0, -1], [0, -1, 1], [-1, 0, 1]];
    for (const r of rows) while (r.length < w) r.push(r[2]);
    groups--;
    first = (3 ** (w - 2) - 1) / 2;
    second = 3 ** (w - 2) + 2 * first;
  }
  for (let code = 1; groups > 0; code++) {
    let row = new Array(w).fill(0);
    let lead = 0;
    for (let c = w - 1, x = code; c >= 1; c--, x = Math.floor(x / 3)) {
      row[c] = x % 3 === 2 ? -1 : x % 3;
      if (row[c] !== 0) lead = row[c];
    }
    if (lead === -1 || code === first || code === second) continue;
    for (let turn = 0; turn < 3; turn++) {
      rows.push(row);
      row = row.map((v) => (v === 1 ? -1 : v + 1));
    }
    groups--;
  }
  if (n % 3 !== 0) rows.push(new Array(w).fill(0));
  if (n % 3 === 2 && g === 1) rows.push(new Array(w).fill(1));
  return rows;
}

// Return null if no plan works. Else one array for each weighing: entry i is 1 if coin i
// is on the left pan, -1 on the right, 0 aside (entry 0 is coin 0).
function planWeighings(n, g) {
  if (n === 2 && g === 0) return null;
  let w = 0;
  while ((3 ** w + 2 * g - 1) / 2 < n && n > 1) w++;
  const side = Array.from({ length: w }, () => new Array(n + 1).fill(0));
  const rows = makeRows(n, g, w);
  for (let coin = 1; coin <= n; coin++) {
    const row = rows[coin - 1];
    for (let c = 0; c < w; c++) {
      side[c][coin] = row[c];
      side[c][0] -= row[c];
    }
  }
  return side;
}

const side = planWeighings(data[0], data[1]);
if (side === null) {
  console.log(-1);
} else {
  const out = [side.length];
  for (const s of side) {
    const left = [];
    const right = [];
    s.forEach((v, i) => {
      if (v === 1) left.push(i);
      if (v === -1) right.push(i);
    });
    out.push(left.length, left.join(" "), right.join(" "));
  }
  console.log(out.join("\n"));
}
