const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// The place of the other end of the piece whose end is at place p.
function partner(state, p) {
  const step = ((state >> (2 * p)) & 3) === 1 ? 1 : -1;
  let depth = 0;
  while (true) {
    const d = (state >> (2 * p)) & 3;
    if (d === 1) depth++;
    if (d === 2) depth--;
    if (depth === 0) return p;
    p += step;
  }
}

// Glue the state to its turned copy through the middle. Is the result one loop?
function oneLoop(state, c, odd, middle) {
  // nodes 0..c-1: open ends above the middle; nodes c..2c-1: open ends below it
  const arc = new Array(2 * c).fill(-1);
  const link = new Array(2 * c).fill(-1);
  let ends = 0;
  for (let j = 0; j < c; j++) {
    if ((state >> (2 * j)) & 3) {
      const other = partner(state, j);
      arc[j] = other;
      arc[2 * c - 1 - j] = 2 * c - 1 - other;
      ends += 2;
    }
  }
  let carried = -1;
  for (let j = 0; j < c; j++) {
    const above = arc[j] >= 0 ? 1 : 0;
    const below = arc[c + j] >= 0 ? 1 : 0;
    if (!odd) {
      if (above !== below) return false;
      link[j] = c + j;
      link[c + j] = j;
      continue;
    }
    if (above && below && carried >= 0) return false;
    const used = above || below || carried >= 0;
    if (middle[j] === (used ? "#" : "*")) return false;
    const end = above ? j : c + j;
    if (above && below) {
      link[j] = c + j;
      link[c + j] = j;
    } else if ((above || below) && carried < 0) {
      carried = end;
    } else if (above || below) {
      link[carried] = end;
      link[end] = carried;
      carried = -1;
    }
  }
  const first = arc.findIndex((x) => x >= 0);
  let node = first;
  let seen = 0;
  do {
    node = link[arc[node]];
    seen += 2;
  } while (node !== first);
  return seen === ends;
}

// Return the number of lanes modulo 1000000007.
function countLanes(r, c, grid) {
  const sign = (i, j) => {
    const both = grid[i][j] + grid[r - 1 - i][c - 1 - j];
    return both.includes("#") ? "#" : both.includes("*") ? "*" : ".";
  };
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) if (grid[i][j] === "*" && sign(i, j) === "#") return 0;
  let layer = new Map([[0, 1]]);
  for (let i = 0; i < Math.floor(r / 2); i++) {
    const shifted = new Map();
    for (const [state, ways] of layer) shifted.set(state << 2, ways);
    layer = shifted;
    for (let j = 0; j < c; j++) {
      const here = sign(i, j);
      const a = 2 * j;
      const b = 2 * j + 2;
      const following = new Map();
      const put = (state, ways) => following.set(state, ((following.get(state) || 0) + ways) % MOD);
      for (const [state, ways] of layer) {
        const left = (state >> a) & 3;
        const up = (state >> b) & 3;
        const rest = state & ~(15 << a);
        if (here === "#") {
          if (left === 0 && up === 0) put(state, ways);
        } else if (left === 0 && up === 0) {
          if (here === ".") put(state, ways);
          if (j < c - 1) put(state | (1 << a) | (2 << b), ways);
        } else if (left === 0 || up === 0) {
          const end = left + up;
          put(rest | (end << a), ways);
          if (j < c - 1) put(rest | (end << b), ways);
        } else if (left === 1 && up === 1) {
          put(rest ^ (3 << (2 * partner(state, j + 1))), ways);
        } else if (left === 2 && up === 2) {
          put(rest ^ (3 << (2 * partner(state, j))), ways);
        } else if (left === 2 && up === 1) {
          put(rest, ways);
        }
      }
      layer = following;
    }
  }
  const odd = r % 2 === 1;
  const middle = [];
  if (odd) for (let j = 0; j < c; j++) middle.push(sign((r - 1) / 2, j));
  let total = 0;
  for (const [state, ways] of layer) {
    if (state !== 0 && oneLoop(state, c, odd, middle)) total = (total + ways) % MOD;
  }
  return total;
}

console.log(countLanes(Number(data[0]), Number(data[1]), data.slice(2)));
