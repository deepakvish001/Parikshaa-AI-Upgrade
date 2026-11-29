const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Rows start at 0, k, 2k, ...; the last row may have fewer than k students.
function rowTallest(heights, k) {
  const result = [];
  for (let start = 0; start < heights.length; start += k) {
    let best = heights[start];
    for (let j = start + 1; j < Math.min(start + k, heights.length); j++) {
      if (heights[j] > best) best = heights[j];
    }
    result.push(best);
  }
  return result;
}

function main() {
  const n = Number(data[0]), k = Number(data[1]);
  const heights = new Array(n);
  for (let i = 0; i < n; i++) heights[i] = Number(data[2 + i]);
  process.stdout.write(rowTallest(heights, k).join(" ") + "\n");
}

main();
