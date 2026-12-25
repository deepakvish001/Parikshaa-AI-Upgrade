const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest profit.
function bestLoop(n, m, w, value) {
  // two bits for each open end on the border: 0 none, 1 left end of a piece, 2 right end
  const slot = new Int32Array(1 << (2 * m + 4)).fill(-1);
  let states = [0];
  let best = [0];
  let answer = -Infinity;
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      const here = 2 * j;
      const there = here + 2;
      const cell = i < n && j < m ? value[i][j] : 0;
      const nextStates = [];
      const nextBest = [];
      const keep = (to, profit) => {
        let down = to & ((4 << here) - 1);
        let sides = 0;
        for (down = (down | (down >> 1)) & 0x55555; down > 0; down >>= 2) sides += down & 1;
        const total = sides % 2 === 1 ? profit + cell : profit;
        if (slot[to] < 0) {
          slot[to] = nextStates.length;
          nextStates.push(to);
          nextBest.push(total);
        } else if (total > nextBest[slot[to]]) nextBest[slot[to]] = total;
      };
      for (let s = 0; s < states.length; s++) {
        const state = states[s];
        const profit = best[s];
        const left = (state >> here) & 3;
        const up = (state >> there) & 3;
        const rest = state & ~(15 << here);
        if (!left && !up) {
          keep(rest, profit);
          if (i < n && j < m) keep(rest | (1 << here) | (2 << there), profit - 2 * w);
        } else if (!left || !up) {
          if (i < n) keep(rest | ((left | up) << here), profit - w);
          if (j < m) keep(rest | ((left | up) << there), profit - w);
        } else if (left === 1 && up === 2) {
          if (rest === 0) answer = Math.max(answer, profit);
        } else if (left === 2 && up === 1) {
          keep(rest, profit);
        } else {
          // two left ends or two right ends: the partner of the inner one changes its side
          const turn = left === 1 ? 2 : -2;
          let at = left === 1 ? there : here;
          let open = 1;
          while (open > 0) {
            at += turn;
            const end = (rest >> at) & 3;
            if (end) open += end === left ? 1 : -1;
          }
          keep(rest ^ (3 << at), profit);
        }
      }
      for (const s of nextStates) slot[s] = -1;
      states = nextStates;
      best = nextBest;
    }
    states = states.map((s) => s << 2);
  }
  return answer;
}

const [n, m, w] = data;
const value = [];
for (let i = 0; i < n; i++) value.push(data.slice(3 + i * m, 3 + i * m + m));
console.log(String(bestLoop(n, m, w, value)));
