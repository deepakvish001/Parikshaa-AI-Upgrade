const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// k is a BigInt; right[i] and down[i] are strings of the signs = ! . Return the count modulo 10^9 + 7.
function plantingWays(n, m, k, right, down) {
  const mod = 1000000007;
  const kinds = Number(k % 1000000007n);
  const times = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  // a state has 3 bits for the label of each column, 0 = forgotten; slot gives its place in the list
  const slot = new Int32Array(1 << (3 * m)).fill(-1);
  let states = [0];
  let ways = [1];
  const label = new Int32Array(m);
  const name = new Int32Array(9);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const leftSign = j ? right[i][j - 1] : ".";
      const upSign = i ? down[i - 1][j] : ".";
      const dropLeft = j > 0 && (i === n - 1 || down[i][j - 1] === ".");
      const dropHere = j === m - 1 && (i === n - 1 || down[i][j] === ".");
      const nextStates = [];
      const nextWays = [];
      for (let s = 0; s < states.length; s++) {
        let d = 0;
        for (let c = 0; c < m; c++) {
          label[c] = (states[s] >> (3 * c)) & 7;
          d = Math.max(d, label[c]);
        }
        for (let x = 1; x <= d + 1; x++) {
          if (leftSign !== "." && (x === label[j - 1]) !== (leftSign === "=")) continue;
          if (upSign !== "." && (x === label[j]) !== (upSign === "=")) continue;
          const add = x <= d ? ways[s] : times(ways[s], (kinds - d + mod) % mod);
          name.fill(0);
          let used = 0;
          let to = 0;
          for (let c = 0; c < m; c++) {
            let y = c === j ? x : label[c];
            if ((c === j - 1 && dropLeft) || (c === j && dropHere)) y = 0;
            if (y && !name[y]) name[y] = ++used;
            to |= name[y] << (3 * c);
          }
          if (slot[to] < 0) {
            slot[to] = nextStates.length;
            nextStates.push(to);
            nextWays.push(0);
          }
          nextWays[slot[to]] = (nextWays[slot[to]] + add) % mod;
        }
      }
      for (const s of nextStates) slot[s] = -1;
      states = nextStates;
      ways = nextWays;
    }
  }
  return ways.reduce((a, b) => (a + b) % mod, 0);
}

const n = Number(data[0]);
const m = Number(data[1]);
const k = BigInt(data[2]);
let at = 3;
const right = [];
for (let i = 0; i < n; i++) right.push(m > 1 ? data[at++] : "");
const down = data.slice(at, at + n - 1);
console.log(String(plantingWays(n, m, k, right, down)));
