const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the answer (or -1) for every m in queries.
function twoBundles(c, queries) {
  c.sort((a, b) => a - b);
  const k = c.length;
  const prefix = new Array(k + 1).fill(0);
  for (let i = 0; i < k; i++) prefix[i + 1] = prefix[i] + c[i];
  return queries.map((m) => {
    if (k < 2 || c[k - 2] < m) return -1;
    let low = 0, high = k;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (c[mid] < m - 1) low = mid + 1;
      else high = mid;
    }
    const others = prefix[low] + (k - low) * (m - 1);
    return others - (m - 1) + c[k - 1] + 1;
  });
}

const k = data[0];
console.log(twoBundles(data.slice(2, 2 + k), data.slice(2 + k)).join(" "));
