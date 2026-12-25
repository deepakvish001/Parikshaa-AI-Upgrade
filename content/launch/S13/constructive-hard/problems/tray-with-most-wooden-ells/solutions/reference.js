const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const SHAPES = [
  [[0, 0], [0, 1], [0, 2], [1, 0]], [[0, 0], [0, 1], [0, 2], [1, 2]],
  [[0, 0], [0, 1], [1, 0], [2, 0]], [[0, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 0], [1, -2], [1, -1], [1, 0]], [[0, 0], [1, 0], [1, 1], [1, 2]],
  [[0, 0], [1, 0], [2, -1], [2, 0]], [[0, 0], [1, 0], [2, 0], [2, 1]],
];

const emptyGrid = (h, w) => Array.from({ length: h }, () => new Array(w).fill(0));

// a best filling of a small tray, found by search
function solveSmall(h, w) {
  const cells = emptyGrid(h, w);
  const pieces = Math.floor((h * w) / 4) - ((h * w) % 8 === 4 ? 1 : 0);
  const go = (at, left, skip) => {
    while (at < h * w && cells[Math.floor(at / w)][at % w]) at++;
    if (left === 0 || at === h * w) return left === 0;
    const r = Math.floor(at / w);
    const c = at % w;
    for (const shape of SHAPES) {
      if (!shape.every(([a, b]) => r + a < h && cells[r + a][c + b] === 0)) continue;
      for (const [a, b] of shape) cells[r + a][c + b] = left;
      if (go(at + 1, left - 1, skip)) return true;
      for (const [a, b] of shape) cells[r + a][c + b] = 0;
    }
    return skip > 0 && go(at + 1, left, skip - 1);
  };
  go(0, pieces, h * w - 4 * pieces);
  return cells;
}

// Return n rows: 0 for an empty square, else the number of its piece.
function packTray(n, m) {
  const tray = emptyGrid(n, m);
  if (n === 1 || m === 1) return tray;
  const two = solveSmall(2, 8);
  const three = solveSmall(3, 8);
  let used = 0;
  let h = n;
  let w = m;
  const stamp = (block, top, left, turned) => {
    let most = 0;
    block.forEach((row, x) =>
      row.forEach((v, y) => {
        if (!v) return;
        most = Math.max(most, v);
        if (turned) tray[top + y][left + x] = used + v;
        else tray[top + x][left + y] = used + v;
      })
    );
    used += most;
  };
  while (w > 9) {
    w -= 8;
    for (let at = 0; at < h; ) {
      const block = (h - at) % 2 ? three : two;
      stamp(block, at, w, false);
      at += block.length;
    }
  }
  while (h > 9) {
    h -= 8;
    for (let at = 0; at < w; ) {
      const block = (w - at) % 2 ? three : two;
      stamp(block, h, at, true);
      at += block.length;
    }
  }
  stamp(solveSmall(h, w), 0, 0, false);
  return tray;
}

const tray = packTray(data[0], data[1]);
let k = 0;
for (const row of tray) for (const v of row) k = Math.max(k, v);
console.log(k + "\n" + tray.map((row) => row.join(" ")).join("\n"));
