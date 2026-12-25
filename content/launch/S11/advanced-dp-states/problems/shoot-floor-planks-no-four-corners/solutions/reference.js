const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// floor[r] is row r, '.' or '#'. Return the number of valid plank layouts, mod 1000000007.
function countFloors(h, w, floor) {
  const mod = 1000000007;
  const freeCells = new Array(w + 1).fill(0);
  for (let c = 0; c < w; c++)
    for (let r = 0; r < h; r++)
      if (floor[r][c] === ".") freeCells[c] |= 1 << r;
  let ways = new Map([[0, 1]]);
  for (let c = 0; c < w; c++) {
    const here = freeCells[c], after = freeCells[c + 1];
    const square = here & (here >> 1) & after & (after >> 1);
    const found = new Map();
    const fill = (r, taken, out, upright, list) => {
      if (r === h) {
        list.push([out, upright]);
        return;
      }
      const bit = 1 << r;
      if (!(here & bit) || (taken & bit)) {
        fill(r + 1, taken, out, upright, list);
        return;
      }
      if (after & bit) fill(r + 1, taken, out | bit, upright, list);
      if (r + 1 < h && (here & (bit << 1)) && !(taken & (bit << 1))) fill(r + 2, taken, out, upright | bit, list);
    };
    const nxt = new Map();
    for (const [code, v] of ways) {
      const taken = code & ((1 << h) - 1), need = code >> h;
      if (!found.has(taken)) {
        const list = [];
        fill(0, taken, 0, 0, list);
        found.set(taken, list);
      }
      for (const [out, upright] of found.get(taken)) {
        if (need & ~upright) continue;
        const open = square & ~upright & ~out & ~(out >> 1);
        const key = out | (open << h);
        nxt.set(key, ((nxt.get(key) || 0) + v) % mod);
      }
    }
    ways = nxt;
  }
  return ways.get(0) || 0;
}

console.log(countFloors(Number(data[0]), Number(data[1]), data.slice(2)));
