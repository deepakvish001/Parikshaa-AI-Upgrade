function commonPrefix(s) {
  const n = s.length;
  const z = new Int32Array(n);
  z[0] = n;
  let left = 0, right = 0;
  for (let i = 1; i < n; i++) {
    let k = i < right ? Math.min(right - i, z[i - left]) : 0;
    while (i + k < n && s[k] === s[i + k]) k++;
    z[i] = k;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
  }
  return z;
}

function countCuts(s) {
  const n = s.length;
  const front = commonPrefix([...s]), back = commonPrefix([...s].reverse());
  const sign = new Int32Array(n + 1);
  sign[1] = 1;
  for (let d = 1; 2 * d <= n; d++)
    if (sign[d] !== 0)
      for (let x = 2 * d; x <= n; x += d) sign[x] -= sign[d];
  let total = 0;
  for (let k = 1; 2 * k < n; k++) {
    const a = k + front[k], b = k + back[k], head = front[n - k], tail = back[n - k];
    for (let size = 2 * k, m = 2; size <= Math.min(n - 1, a + b); size += k, m++) {
      let cuts = 0;
      if (head >= k) cuts += Math.max(0, Math.min(size - k, a) - Math.max(k, size - b) + 1);
      cuts += Math.max(0, Math.min(k - 1, head) - Math.max(0, size - b) + 1);
      cuts += Math.max(0, Math.min(k - 1, tail) - Math.max(0, size - a) + 1);
      total -= sign[m] * cuts;
    }
  }
  return total;
}

console.log(String(countCuts(require("fs").readFileSync(0, "utf8").trim())));
