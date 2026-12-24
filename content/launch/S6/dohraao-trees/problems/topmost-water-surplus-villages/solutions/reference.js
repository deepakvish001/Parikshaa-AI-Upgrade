const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function surplusBoards(n, parent, w) {
  const total = w.slice();
  for (let i = n; i > 1; i--) total[parent[i]] += total[i];
  const inside = new Uint8Array(n + 1);
  let boards = 0;
  let covered = 0;
  for (let i = 1; i <= n; i++) {
    if (i > 1 && inside[parent[i]]) {
      inside[i] = 1;
    } else if (total[i] >= 0) {
      inside[i] = 1;
      boards++;
    }
    if (inside[i]) covered++;
  }
  return [boards, covered];
}

const n = data[0];
const w = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(surplusBoards(n, parent, w).join(" "));
