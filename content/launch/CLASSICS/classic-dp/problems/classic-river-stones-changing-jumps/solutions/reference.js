const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function canCross(stones) {
  const n = stones.length;
  const can = [];
  for (let i = 0; i < n; i++) can.push(new Uint8Array(n + 2));
  can[0][0] = 1;
  let any = false;
  for (let i = 1; i < n; i++) {
    any = false;
    for (let j = 0; j < i; j++) {
      const d = stones[i] - stones[j];
      if (d > j + 1) continue;
      if (can[j][d] || can[j][d - 1] || can[j][d + 1]) {
        can[i][d] = 1;
        any = true;
      }
    }
  }
  return any;
}

console.log(canCross(data.slice(1)) ? "YES" : "NO");
