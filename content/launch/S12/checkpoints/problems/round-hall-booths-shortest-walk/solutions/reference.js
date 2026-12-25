const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a is the list of queues (index 0 is booth 1), changes holds pairs [j, x]. Return the q answers.
function shortestWalks(n, c, a, changes) {
  let size = 1;
  while (size < n) size *= 2;
  const t = Array.from({ length: 7 }, () => new Float64Array(2 * size));
  const [total, pre, suf, most, lpre, lsuf, least] = t;
  const leaf = (i, v) => {
    total[i] = v;
    pre[i] = suf[i] = most[i] = Math.max(v, 0);
    lpre[i] = lsuf[i] = least[i] = Math.min(v, 0);
  };
  const pull = (i) => {
    const l = 2 * i, r = l + 1;
    total[i] = total[l] + total[r];
    pre[i] = Math.max(pre[l], total[l] + pre[r]);
    suf[i] = Math.max(suf[r], total[r] + suf[l]);
    most[i] = Math.max(most[l], most[r], suf[l] + pre[r]);
    lpre[i] = Math.min(lpre[l], total[l] + lpre[r]);
    lsuf[i] = Math.min(lsuf[r], total[r] + lsuf[l]);
    least[i] = Math.min(least[l], least[r], lsuf[l] + lpre[r]);
  };
  for (let i = 0; i < n; i++) leaf(size + i, a[i] - c);
  for (let i = size - 1; i > 0; i--) pull(i);
  return changes.map(([j, x]) => {
    let i = size + j - 1;
    leaf(i, x - c);
    for (i >>= 1; i > 0; i >>= 1) pull(i);
    if (total[1] > 0) return -1;
    const block = Math.max(most[1], total[1] - least[1]);
    return Math.ceil(block / c);
  });
}

const [n, q, c] = data;
const a = data.slice(3, 3 + n);
const changes = [];
for (let i = 0; i < q; i++) changes.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(shortestWalks(n, c, a, changes).join("\n"));
