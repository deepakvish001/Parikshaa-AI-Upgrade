const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the smallest number of moves from s to t, modulo 1000000007.
function ringMoves(s, t) {
  const mod = 1000000007;
  const n = s.length;
  const one = new Array(n + 1).fill(0);
  const two = new Array(n + 1).fill(0);
  for (let m = 1; m <= n; m++) {
    one[m] = (2 * two[m - 1] + 1) % mod;
    two[m] = (2 * two[m - 1] + one[m - 1] + 2) % mod;
  }
  const gather = (at, rings, post) => {
    let cost = 0;
    for (let i = rings - 1; i >= 0; i--) {
      const here = at[i];
      if (here === post) continue;
      if ((post - here + 3) % 3 === 1) cost += 1 + two[i];
      else cost += 2 + one[i] + two[i];
      post = (here + 2) % 3;
    }
    return cost % mod;
  };
  const now = Array.from(s, (c) => "ABC".indexOf(c));
  const goal = Array.from(t, (c) => "ABC".indexOf(c));
  const mirrored = goal.map((p) => (3 - p) % 3);
  let top = n - 1;
  while (top >= 0 && now[top] === goal[top]) top--;
  if (top < 0) return 0;
  const start = now[top];
  const steps = (goal[top] - start + 3) % 3;
  const other = (start + 2) % 3;
  const first = gather(now, top, other);
  if (steps === 1) return (first + 1 + gather(mirrored, top, (3 - other) % 3)) % mod;
  return (first + 2 + one[top] + gather(mirrored, top, (3 - start) % 3)) % mod;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) out.push(ringMoves(data[1 + 2 * i], data[2 + 2 * i]));
console.log(out.join("\n"));
