const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallBlock(m, K, at, used, sum, q) {
  if (at === m) return sum === K;
  for (let v = 0; v < m; v++) {
    if (v === at || (used >> v) & 1) continue;
    q[at] = v;
    if (smallBlock(m, K, at + 1, used | (1 << v), sum + Math.abs(v - at), q)) return true;
  }
  return false;
}

// Return the new spots of the robots on spots 1..n, or [] if it is impossible.
function newSpots(n, K) {
  const low = n + (n % 2);
  if (n < 2 || K % 2 !== 0 || K < low || K > Math.floor((n * n) / 2)) return [];
  const p = new Array(n).fill(0);
  let left = 0;
  let m = n;
  while (m > 0) {
    if (K <= 2 * m - 2) {
      const size = K - m + 2;
      for (let i = left; i < left + size - 1; i++) p[i] = i + 2;
      p[left + size - 1] = left + 1;
      for (let i = left + size; i < left + m; i += 2) { p[i] = i + 2; p[i + 1] = i + 1; }
      break;
    }
    if (m <= 7) {
      const q = new Array(m);
      smallBlock(m, K, 0, 0, 0, q);
      for (let i = 0; i < m; i++) p[left + i] = left + q[i] + 1;
      break;
    }
    const inside = m - 2 + ((m - 2) % 2);
    const right = left + m - 1;
    if (K - 2 * (m - 1) >= inside) {
      p[left] = right + 1;
      p[right] = left + 1;
      K -= 2 * (m - 1);
      left++;
    } else {
      p[right - 1] = right + 1;
      p[right] = right;
      K -= 2;
    }
    m -= 2;
  }
  return p;
}

const out = [];
for (let c = 0; c < data[0]; c++) {
  const p = newSpots(data[1 + 2 * c], data[2 + 2 * c]);
  out.push(p.length ? p.join(" ") : "-1");
}
console.log(out.join("\n"));
