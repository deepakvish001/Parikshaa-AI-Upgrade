const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// posters[i] is [r1, c1, r2, c2], rows and columns from 1. Return [bare, number].
function removeOne(R, C, posters) {
  const w = C + 2;
  const diff = new Int32Array((R + 2) * w);
  const single = new Int32Array((R + 1) * w);
  const column = new Int32Array(w);
  for (const [r1, c1, r2, c2] of posters) {
    diff[r1 * w + c1]++;
    diff[r1 * w + c2 + 1]--;
    diff[(r2 + 1) * w + c1]--;
    diff[(r2 + 1) * w + c2 + 1]++;
  }
  let bare = 0;
  for (let r = 1; r <= R; r++) {
    let running = 0;
    let marked = 0;
    for (let c = 1; c <= C; c++) {
      column[c] += diff[r * w + c];
      running += column[c];
      if (running === 0) bare++;
      if (running === 1) marked++;
      single[r * w + c] = single[(r - 1) * w + c] + marked;
    }
  }
  let best = -1;
  let who = 0;
  posters.forEach(([r1, c1, r2, c2], i) => {
    const alone = single[r2 * w + c2] - single[r2 * w + c1 - 1] - single[(r1 - 1) * w + c2] + single[(r1 - 1) * w + c1 - 1];
    if (alone > best) {
      best = alone;
      who = i + 1;
    }
  });
  return [bare + best, who];
}

const [R, C, k] = data;
const posters = [];
for (let i = 0; i < k; i++) posters.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(removeOne(R, C, posters).join(" "));
