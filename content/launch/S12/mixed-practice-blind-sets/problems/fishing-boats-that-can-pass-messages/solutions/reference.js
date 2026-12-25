const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boats[i] = [x, y]. Return [number of groups, size of the biggest].
function radioGroups(X, Y, boats) {
  boats.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const n = boats.length;
  const ys = [...new Set(boats.map((p) => p[1]))].sort((a, b) => a - b);
  const firstAtLeast = (value) => {
    let lo = 0, hi = ys.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ys[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let size = 1;
  while (size < ys.length) size *= 2;
  const tree = new Int32Array(2 * size).fill(-1);
  const group = new Int32Array(n), members = new Int32Array(n).fill(1);
  for (let i = 0; i < n; i++) group[i] = i;
  const find = (a) => {
    while (group[a] !== a) a = group[a] = group[group[a]];
    return a;
  };
  let groups = n, biggest = 1;
  for (let i = 0; i < n; i++) {
    const [x, y] = boats[i];
    const mid = firstAtLeast(y);
    for (const [from, to] of [[mid, firstAtLeast(y + Y + 1)], [firstAtLeast(y - Y), mid + 1]]) {
      let best = -1;
      for (let lo = from + size, hi = to + size; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) best = Math.max(best, tree[lo++]);
        if (hi & 1) best = Math.max(best, tree[--hi]);
      }
      if (best >= 0 && x - boats[best][0] <= X) {
        const a = find(i), b = find(best);
        if (a !== b) {
          group[a] = b;
          members[b] += members[a];
          biggest = Math.max(biggest, members[b]);
          groups--;
        }
      }
    }
    for (let node = size + mid; node; node >>= 1) tree[node] = i;
  }
  return [groups, biggest];
}

const [n, X, Y] = data;
const boats = [];
for (let i = 0; i < n; i++) boats.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(radioGroups(X, Y, boats).join(" "));
