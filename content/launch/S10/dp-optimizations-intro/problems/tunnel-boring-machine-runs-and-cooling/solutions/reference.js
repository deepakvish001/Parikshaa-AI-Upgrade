const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the profit of hour i (0-indexed). Runs last l..r hours; rest g after a run of at most m hours, else h.
function bestDig(n, l, m, r, g, h, a) {
  const p = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) p[i] = p[i - 1] + a[i - 1];
  const freeAt = new Array(n + 1).fill(0);
  const shortEnd = new Array(n + 1).fill(-1e18);
  const longEnd = new Array(n + 1).fill(-1e18);
  const near = [], far = [];
  let nh = 0, fh = 0, answer = 0;
  const push = (q, head, s) => {
    const key = freeAt[s] - p[s - 1];
    while (q.length > head && freeAt[q[q.length - 1]] - p[q[q.length - 1] - 1] <= key) q.pop();
    q.push(s);
  };
  for (let e = 1; e <= n; e++) {
    if (e > 1) {
      let best = freeAt[e - 1];
      if (e - 1 - g >= 1) best = Math.max(best, shortEnd[e - 1 - g]);
      if (e - 1 - h >= 1) best = Math.max(best, longEnd[e - 1 - h]);
      freeAt[e] = best;
    }
    if (e - l + 1 >= 1) push(near, nh, e - l + 1);
    while (near.length > nh && near[nh] < e - m + 1) nh++;
    if (e - m >= 1) push(far, fh, e - m);
    while (far.length > fh && far[fh] < e - r + 1) fh++;
    if (near.length > nh) shortEnd[e] = p[e] + freeAt[near[nh]] - p[near[nh] - 1];
    if (far.length > fh) longEnd[e] = p[e] + freeAt[far[fh]] - p[far[fh] - 1];
    answer = Math.max(answer, shortEnd[e], longEnd[e]);
  }
  return answer;
}

const [n, l, m, r, g, h] = data;
console.log(String(bestDig(n, l, m, r, g, h, data.slice(6))));
