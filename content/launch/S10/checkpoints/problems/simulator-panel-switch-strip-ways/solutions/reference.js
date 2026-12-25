const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// switches[i] = [l, r]. Return the number of sets modulo 10^9 + 7.
function countChoices(target, switches) {
  const n = target.length;
  const odd = new Int32Array(n + 1);
  const parent = new Int32Array(n + 1);
  const lamp = (i) => (i >= 0 && i < n && target[i] === "1" ? 1 : 0);
  for (let i = 0; i <= n; i++) {
    odd[i] = lamp(i - 1) ^ lamp(i);
    parent[i] = i;
  }
  const root = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  let groups = n + 1;
  for (const [l, r] of switches) {
    const a = root(l - 1);
    const b = root(r);
    if (a !== b) {
      parent[a] = b;
      odd[b] ^= odd[a];
      groups--;
    }
  }
  for (let x = 0; x <= n; x++) if (parent[x] === x && odd[x]) return 0;
  let ways = 1;
  for (let i = switches.length - (n + 1 - groups); i > 0; i--) ways = (ways * 2) % 1000000007;
  return ways;
}

const m = Number(data[1]);
const switches = [];
for (let i = 0; i < m; i++) switches.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(String(countChoices(data[2], switches)));
