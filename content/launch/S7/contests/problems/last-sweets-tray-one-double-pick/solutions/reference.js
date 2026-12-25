const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestLead(v) {
  const n = v.length;
  const fresh = () => [0, 1, 2, 3].map(() => new Array(n + 1).fill(0));
  let one = fresh();
  let two = fresh();
  for (let length = 1; length <= n; length++) {
    const now = fresh();
    for (let left = 0; left + length <= n; left++) {
      const right = left + length - 1;
      for (let mine = 0; mine < 2; mine++) {
        for (let his = 0; his < 2; his++) {
          const after = one[his * 2 + mine];
          let best = Math.max(v[left] - after[left + 1], v[right] - after[left]);
          if (mine && length >= 2) {
            const rest = two[his * 2];
            best = Math.max(best, v[left] + v[left + 1] - rest[left + 2], v[right] + v[right - 1] - rest[left]);
          }
          now[mine * 2 + his][left] = best;
        }
      }
    }
    two = one;
    one = now;
  }
  return one[3][0];
}

console.log(bestLead(data.slice(1, data[0] + 1)));
