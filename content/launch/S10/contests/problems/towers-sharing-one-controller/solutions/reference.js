const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function commonOf(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

// Return [length of the longest good stretch, number of good stretches].
function sharedGroups(n, a) {
  const table = [Int32Array.from(a)];
  for (let half = 1; 2 * half <= n; half *= 2) {
    const row = table[table.length - 1];
    const next = new Int32Array(row.length - half);
    for (let i = 0; i < next.length; i++) next[i] = commonOf(row[i], row[i + half]);
    table.push(next);
  }
  let left = 0;
  let longest = 0;
  let total = 0;
  for (let right = 0; right < n; right++) {
    let len;
    while (true) {
      len = right - left + 1;
      const k = 31 - Math.clz32(len);
      if (commonOf(table[k][left], table[k][right - (1 << k) + 1]) >= len) break;
      left++;
    }
    total += len;
    longest = Math.max(longest, len);
  }
  return [longest, total];
}

const n = data[0];
console.log(sharedGroups(n, data.slice(1, n + 1)).join(" "));
