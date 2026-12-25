const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the plank numbers, or [-1] when no set works.
function firstPlankList(marks, target) {
  const basis = new Int32Array(30);
  const stamp = new Int32Array(30);
  const n = marks.length;
  for (let i = 1; i <= n; i++) {
    let v = marks[i - 1];
    let at = i;
    while (v) {
      const b = 31 - Math.clz32(v);
      if (stamp[b] < at) {
        const u = basis[b];
        basis[b] = v;
        v = u;
        const s = stamp[b];
        stamp[b] = at;
        at = s;
        if (!at) break;
      }
      v ^= basis[b];
    }
  }
  const reachable = (x, after) => {
    while (x) {
      const b = 31 - Math.clz32(x);
      if (stamp[b] <= after) return false;
      x ^= basis[b];
    }
    return true;
  };
  if (!reachable(target, 0)) return [-1];
  const chosen = [];
  let rest = target;
  for (let i = 1; i <= n && rest; i++) {
    if (reachable(rest ^ marks[i - 1], i)) {
      chosen.push(i);
      rest ^= marks[i - 1];
    }
  }
  return chosen;
}

const [n, target] = data;
const answer = firstPlankList(data.slice(2, 2 + n), target);
console.log(answer.length === 1 && answer[0] === -1 ? "-1" : [answer.length, ...answer].join(" "));
