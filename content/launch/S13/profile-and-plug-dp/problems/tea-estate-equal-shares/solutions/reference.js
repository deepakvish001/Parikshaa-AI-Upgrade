const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the smallest total price, or -1.
function fenceCost(n, m, k, estate, right, down) {
  // a state has 6 bits for each column: the label of its unfinished share and the size of that share
  const label = new Int32Array(m);
  const size = new Int32Array(m);
  const name = new Int32Array(10);
  const power = Array.from({ length: m }, (_, c) => 64 ** c);
  let best = new Map([[0, 0]]);
  let after = new Map();
  // put a new cell of share x with s beds at column j; shares x and y become one
  const put = (j, x, y, s, price) => {
    name.fill(0);
    let used = 0;
    let to = 0;
    for (let c = 0; c < m; c++) {
      const mine = c === j || (label[c] > 0 && (label[c] === x || label[c] === y));
      const share = mine ? x : label[c];
      const beds = mine ? s : size[c];
      if (share === 0 || beds === k) continue;
      if (!name[share]) name[share] = ++used;
      to += (name[share] * 8 + beds) * power[c];
    }
    const old = after.get(to);
    if (old === undefined || price < old) after.set(to, price);
  };
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const a = j && estate[i][j - 1] === "." ? right[i][j - 1] : 0;
      const b = i && estate[i - 1][j] === "." ? down[i - 1][j] : 0;
      after = new Map();
      for (const [state, price] of best) {
        let rest = state;
        for (let c = 0; c < m; c++) {
          const digit = rest % 64;
          rest = (rest - digit) / 64;
          size[c] = digit & 7;
          label[c] = digit >> 3;
        }
        const up = label[j];
        const left = j ? label[j - 1] : 0;
        let leaves = up > 0;
        for (let c = 0; c < m; c++) if (c !== j && label[c] === up) leaves = false;
        if (estate[i][j] === "#") {
          if (!leaves) put(j, 0, 0, 0, price);
          continue;
        }
        if (!leaves) put(j, 9, 9, 1, price + a + b);
        if (up && up === left) {
          if (size[j] < k) put(j, up, up, size[j] + 1, price);
          continue;
        }
        if (up && size[j] < k) put(j, up, up, size[j] + 1, price + a);
        if (left && !leaves && size[j - 1] < k) put(j, left, left, size[j - 1] + 1, price + b);
        if (up && left && size[j] + size[j - 1] < k) put(j, up, left, size[j] + size[j - 1] + 1, price);
      }
      best = after;
    }
  }
  return best.has(0) ? best.get(0) : -1;
}

const [n, m, k] = data.slice(0, 3).map(Number);
const estate = data.slice(3, 3 + n);
let at = 3 + n;
const read = (rows, width) => Array.from({ length: rows }, () => data.slice(at, (at += width)).map(Number));
const right = read(n, m - 1);
const down = read(n - 1, m);
console.log(String(fenceCost(n, m, k, estate, right, down)));
