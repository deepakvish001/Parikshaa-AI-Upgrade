const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Macro v (1..q): kind[v] is "L" (left[v] = letter, a = 0) or "C" (macros left[v], right[v]).
function countInPage(q, kind, left, right, p) {
  const mod = 1000000007;
  const m = p.length;
  const step = [];
  for (let s = 0; s <= m; s++) step.push(new Int32Array(26));
  step[0][p.charCodeAt(0) - 97] = 1;
  for (let state = 1, fall = 0; state <= m; state++) {
    step[state].set(step[fall]);
    if (state < m) {
      const x = p.charCodeAt(state) - 97;
      step[state][x] = state + 1;
      fall = step[fall][x];
    }
  }
  const end = [null];
  const found = [null];
  for (let v = 1; v <= q; v++) {
    end.push(new Int32Array(m + 1));
    found.push(new Int32Array(m + 1));
    for (let s = 0; s <= m; s++) {
      if (kind[v] === "L") {
        end[v][s] = step[s][left[v]];
        found[v][s] = end[v][s] === m ? 1 : 0;
      } else {
        const i = left[v];
        const j = right[v];
        const mid = end[i][s];
        end[v][s] = end[j][mid];
        found[v][s] = (found[i][s] + found[j][mid]) % mod;
      }
    }
  }
  return found[q][0];
}

const q = Number(data[0]);
const kind = [""];
const left = [0];
const right = [0];
let at = 1;
for (let v = 1; v <= q; v++) {
  kind.push(data[at]);
  if (data[at] === "L") {
    left.push(data[at + 1].charCodeAt(0) - 97);
    right.push(0);
    at += 2;
  } else {
    left.push(Number(data[at + 1]));
    right.push(Number(data[at + 2]));
    at += 3;
  }
}
console.log(countInPage(q, kind, left, right, data[at]));
