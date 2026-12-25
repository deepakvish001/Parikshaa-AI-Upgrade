const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = 1000000007;

// Return [cost, plans], or null when no round exists.
function watchmanRound(r, c, field, across, down) {
  let huts = 0;
  let lastHut = 0;
  for (let i = 0; i < r * c; i++) {
    if (field[Math.floor(i / c)][i % c] === "*") {
      huts++;
      lastHut = i;
    }
  }
  if (huts === 1) return [0, 1];
  // A border has c + 1 cut lanes of 4 bits: below each column, and to the right of the last crossing.
  // Code of a cut lane: 0 = not used, else 2 * group + (walks - 1), groups are 1, 2, ...
  let best = -1;
  let plans = 0;
  let cur = new Map([[0, [0, 1]]]);
  const rest = new Array(c + 1).fill(0);
  const b = new Array(c + 1).fill(0);
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const nxt = new Map();
      const water = field[i][j] === "#";
      const hut = field[i][j] === "*";
      const maxDown = !water && i + 1 < r && field[i + 1][j] !== "#" ? 2 : 0;
      const maxRight = !water && j + 1 < c && field[i][j + 1] !== "#" ? 2 : 0;
      for (const [border, [cost, ways]] of cur) {
        for (let t = 0; t <= c; t++) rest[t] = (border >> (4 * t)) & 15;
        const up = rest[j];
        const left = rest[c];
        rest[j] = 0;
        rest[c] = 0;
        const came = (up ? (up & 1) + 1 : 0) + (left ? (left & 1) + 1 : 0);
        const group = up ? up >> 1 : left ? left >> 1 : 7;
        if (up && left) {
          for (let t = 0; t <= c; t++) {
            if (rest[t] && rest[t] >> 1 === left >> 1) rest[t] = group * 2 + (rest[t] & 1);
          }
        }
        let more = false;
        let any = false;
        for (let t = 0; t <= c; t++) {
          if (rest[t]) any = true;
          if (rest[t] >> 1 === group) more = true;
        }
        for (let below = 0; below <= maxDown; below++) {
          for (let right = 0; right <= maxRight; right++) {
            const sum = came + below + right;
            if (sum % 2 === 1 || (hut && sum === 0)) continue;
            let total = cost;
            if (below) total += below * down[i][j];
            if (right) total += right * across[i][j];
            if (came && !below && !right && !more) {
              // the group is closed: fine only when nothing else is open
              if (any || i * c + j < lastHut) continue;
              if (best < 0 || total < best) {
                best = total;
                plans = ways;
              } else if (total === best) {
                plans = (plans + ways) % P;
              }
              continue;
            }
            for (let t = 0; t <= c; t++) b[t] = rest[t];
            if (below) b[j] = group * 2 + below - 1;
            if (right) b[c] = group * 2 + right - 1;
            const name = [0, 0, 0, 0, 0, 0, 0, 0];
            let names = 0;
            let to = 0;
            for (let t = 0; t <= c; t++) {
              if (!b[t]) continue;
              const g = b[t] >> 1;
              if (!name[g]) name[g] = ++names;
              to |= (name[g] * 2 + (b[t] & 1)) << (4 * t);
            }
            const old = nxt.get(to);
            if (old === undefined) {
              nxt.set(to, [total, ways]);
            } else if (total < old[0]) {
              old[0] = total;
              old[1] = ways;
            } else if (total === old[0]) {
              old[1] = (old[1] + ways) % P;
            }
          }
        }
      }
      cur = nxt;
    }
  }
  return best < 0 ? null : [best, plans];
}

const r = Number(data[0]);
const c = Number(data[1]);
const field = data.slice(2, 2 + r);
const costs = data.slice(2 + r).map(Number);
const across = [];
const down = [];
for (let i = 0; i < r; i++) across.push(costs.slice(i * (c - 1), (i + 1) * (c - 1)));
const start = r * (c - 1);
for (let i = 0; i + 1 < r; i++) down.push(costs.slice(start + i * c, start + (i + 1) * c));
const answer = watchmanRound(r, c, field, across, down);
console.log(answer === null ? "-1" : answer.join(" "));
