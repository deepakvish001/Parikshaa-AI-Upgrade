const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The place of the other end of the piece; ends are 1 (opens), 2 (closes), 3 (the other end is final).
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

// The state after skipping the box (-1: not allowed) and the states after using it.
function moves(state, j, c) {
  const done = 1 << (2 * c + 2);
  if (state === done) return [done, []];
  const down = 2 * j;
  const right = 2 * j + 2;
  const left = (state >> down) & 3;
  const up = (state >> right) & 3;
  const rest = state & ~(15 << down);
  let finals = 0;
  for (let p = 0; p <= c; p++) if (((state >> (2 * p)) & 3) === 3) finals++;
  const wide = j < c - 1;
  const use = [];
  if (left === 0 && up === 0) {
    if (wide) use.push(state | (1 << down) | (2 << right));
    if (finals < 2) {
      use.push(state | (3 << down));
      if (wide) use.push(state | (3 << right));
    }
    if (state === 0) use.push(done);
    return [state, use];
  }
  if (left === 0 || up === 0) {
    const end = left + up;
    use.push(rest | (end << down));
    if (wide) use.push(rest | (end << right));
    if (end === 3) {
      if (rest === 0) use.push(done);
    } else if (finals < 2) {
      use.push(rest | (3 << (2 * partner(state, left ? j : j + 1))));
    }
  } else if (left === 3 && up === 3) {
    if (rest === 0) use.push(done);
  } else if (left === 3) {
    use.push(rest | (3 << (2 * partner(state, j + 1))));
  } else if (up === 3) {
    use.push(rest | (3 << (2 * partner(state, j))));
  } else if (left === 1 && up === 1) {
    use.push(rest ^ (3 << (2 * partner(state, j + 1))));
  } else if (left === 2 && up === 2) {
    use.push(rest ^ (3 << (2 * partner(state, j))));
  } else if (left === 2 && up === 1) {
    use.push(rest);
  }
  return [-1, use];
}

// reports: array of [a, b, x]. Return the answers in the same order.
function bestWalks(r, c, honey, reports) {
  const done = 1 << (2 * c + 2);
  // number the states that can be reached at each column, and write down all moves between them
  const number = [];
  const skips = [];
  const uses = [];
  for (let j = 0; j < c; j++) {
    number.push(new Map());
    skips.push([]);
    uses.push([]);
  }
  number[0].set(0, 0);
  const todo = [[0, 0]];
  while (todo.length) {
    const [j, state] = todo.pop();
    const after = (j + 1) % c;
    const from = number[j].get(state);
    const add = (s, into) => {
      if (after === 0 && s !== done) s <<= 2;
      if (!number[after].has(s)) {
        number[after].set(s, number[after].size);
        todo.push([after, s]);
      }
      into[j].push([from, number[after].get(s)]);
    };
    const [skip, use] = moves(state, j, c);
    if (skip >= 0) add(skip, skips);
    for (const s of use) add(s, uses);
  }

  const n = r * c;
  const none = (j) => new Float64Array(number[j].size).fill(-Infinity);
  const front = [none(0)];
  front[0][0] = 0;
  for (let t = 0; t < n; t++) {
    const j = t % c;
    const now = front[t];
    const fresh = none((j + 1) % c);
    const value = honey[(t - j) / c][j];
    for (const [a, b] of skips[j]) if (now[a] > fresh[b]) fresh[b] = now[a];
    for (const [a, b] of uses[j]) if (now[a] + value > fresh[b]) fresh[b] = now[a] + value;
    front.push(fresh);
  }

  let back = none(0);
  back[number[0].get(done)] = 0;
  const through = new Array(n).fill(-Infinity);
  const avoid = new Array(n).fill(-Infinity);
  for (let t = n - 1; t >= 0; t--) {
    const j = t % c;
    const now = front[t];
    const old = none(j);
    const value = honey[(t - j) / c][j];
    for (const [a, b] of skips[j]) {
      if (now[a] + back[b] > avoid[t]) avoid[t] = now[a] + back[b];
      if (back[b] > old[a]) old[a] = back[b];
    }
    for (const [a, b] of uses[j]) {
      if (now[a] + back[b] > through[t]) through[t] = now[a] + back[b];
      if (back[b] + value > old[a]) old[a] = back[b] + value;
    }
    back = old;
  }
  return reports.map(([a, b, x]) => Math.max(avoid[a * c + b], through[a * c + b] + x));
}

const [r, c, q] = data;
const honey = [];
for (let i = 0; i < r; i++) honey.push(data.slice(3 + i * c, 3 + i * c + c));
const reports = [];
for (let k = 0; k < q; k++) reports.push(data.slice(3 + r * c + 3 * k, 6 + r * c + 3 * k));
console.log(bestWalks(r, c, honey, reports).join("\n"));
