const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the list of the best incomes for 0, 1, ..., n - 1 moves.
function allMoves(n, mustard, litchi) {
  // both lists are concave: the best sum for every total index
  const join = (x, y) => {
    if (x.length === 0 || y.length === 0) return [];
    const total = x.length + y.length - 1, out = new Array(total);
    let i = 0, j = 0;
    out[0] = x[0] + y[0];
    while (i + j + 1 < total) {
      if (j + 1 === y.length || (i + 1 < x.length && x[i + 1] - x[i] >= y[j + 1] - y[j])) i++;
      else j++;
      out[i + j] = x[i] + y[j];
    }
    return out;
  };
  // the larger value at every index; y starts `shift` places later
  const better = (x, y, shift) => {
    const out = new Array(Math.max(x.length, y.length === 0 ? 0 : y.length + shift)).fill(-1);
    for (let i = 0; i < x.length; i++) out[i] = x[i];
    for (let i = 0; i < y.length; i++) out[i + shift] = Math.max(out[i + shift], y[i]);
    return out;
  };
  // best[a][b][m]: first place a, last place b, and 2 * m moves (2 * m + 1 if a != b)
  const solve = (l, r) => {
    if (r - l === 1) return [[[mustard[l]], []], [[], [litchi[l]]]];
    const mid = (l + r) >> 1;
    const first = solve(l, mid), second = solve(mid, r);
    // after[c][b]: the second half, when the hives stood at place c just before it
    const after = [0, 1].map((c) => [0, 1].map((b) => better(second[c][b], second[1 - c][b], c === b ? 1 : 0)));
    return [0, 1].map((a) =>
      [0, 1].map((b) => better(join(first[a][b], after[b][b]), join(first[a][1 - b], after[1 - b][b]), a === b ? 1 : 0)),
    );
  };
  const best = solve(0, n);
  const answer = new Array(n).fill(0);
  for (let k = 0; k < n; k++) {
    for (let a = 0; a < 2; a++) {
      const list = best[a][a ^ (k % 2)];
      if ((k >> 1) < list.length) answer[k] = Math.max(answer[k], list[k >> 1]);
    }
  }
  return answer;
}

const n = data[0];
console.log(allMoves(n, data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1)).join(" "));
