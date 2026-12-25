const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of pavings modulo 1000000007.
function countPavings(r, c, grid) {
  const mod = 1000000007;
  const power = [1];
  for (let j = 1; j <= c; j++) power.push(power[j - 1] * 3);
  const states = power[c] * 2;
  let ways = new Int32Array(states);
  let nxt = new Int32Array(states);
  ways[0] = 1;
  const add = (to, value) => {
    const sum = nxt[to] + value;
    nxt[to] = sum >= mod ? sum - mod : sum;
  };
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const free = grid[i][j] === ".";
      const left = j > 0 && free && grid[i][j - 1] === ".";
      const block = i > 0 && left && grid[i - 1][j] === "." && grid[i - 1][j - 1] === ".";
      const down = i + 1 < r && grid[i + 1][j] === ".";
      const unit = power[j];
      nxt.fill(0);
      for (let key = 0; key < states; key++) {
        const value = ways[key];
        if (value === 0) continue;
        const code = key >> 1;
        const up = j > 0 && (key & 1) === 1;
        const old = Math.floor(code / unit) % 3;
        const base = code - old * unit;
        if (!free) add(base * 2, value);
        else if (old === 1) add(base * 2 + 1, value);
        else {
          if (!block || up || old === 2) {
            add(base * 2, value);
            if (down) add((base + unit) * 2, value);
          }
          if (left && !up && Math.floor(code / power[j - 1]) % 3 === 0) add((base + 2 * unit) * 2, value);
        }
      }
      [ways, nxt] = [nxt, ways];
    }
  }
  let total = 0;
  for (const value of ways) total = (total + value) % mod;
  return total;
}

const r = Number(data[0]);
const c = Number(data[1]);
console.log(String(countPavings(r, c, data.slice(2, 2 + r))));
