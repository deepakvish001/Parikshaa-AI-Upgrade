const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], height[i] are for places 2..n. Return one count for each level.
function linkedVillages(n, parent, height, levels) {
  const low = new Array(n + 1).fill(Infinity);
  for (let i = 2; i <= n; i++) low[i] = Math.min(low[parent[i]], height[i]);
  const values = Int32Array.from(low.slice(2)).sort();
  return levels.map((w) => {
    let left = 0;
    let right = values.length;
    while (left < right) {
      const mid = (left + right) >> 1;
      if (values[mid] <= w) left = mid + 1;
      else right = mid;
    }
    return 1 + values.length - left;
  });
}

const n = data[0];
const parent = [0, 0];
const height = [0, 0];
for (let i = 2; i <= n; i++) {
  parent.push(data[2 * i - 2]);
  height.push(data[2 * i - 1]);
}
console.log(linkedVillages(n, parent, height, data.slice(2 * n)).join(" "));
