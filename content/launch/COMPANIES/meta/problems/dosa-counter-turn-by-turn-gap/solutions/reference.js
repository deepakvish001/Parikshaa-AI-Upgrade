const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the orders. Return [number of special shifts, longest length].
function fairShifts(n, d, a) {
  const seen = [new Map([[0, [1, 0]]]), new Map()];
  let total = 0, found = 0, longest = 0;
  for (let r = 1; r <= n; r++) {
    total += r % 2 === 1 ? a[r - 1] : -a[r - 1];
    for (let parity = 0; parity < 2; parity++) {
      const hit = seen[parity].get(parity === 0 ? total - d : total + d);
      if (hit) {
        found += hit[0];
        longest = Math.max(longest, r - hit[1]);
      }
    }
    const slot = seen[r % 2].get(total);
    if (slot) slot[0]++;
    else seen[r % 2].set(total, [1, r]);
  }
  return [found, longest];
}

console.log(fairShifts(data[0], data[1], data.slice(2)).join(" "));
