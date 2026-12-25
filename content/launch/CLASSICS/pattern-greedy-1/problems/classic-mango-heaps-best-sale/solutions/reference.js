const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// heaps: mangoes in each heap. Return the most money (a BigInt) for exactly k sales.
function mostMoney(heaps, k) {
  const n = heaps.length;
  const tall = [...heaps].sort((a, b) => b - a);
  tall.push(0);
  let money = 0n;
  for (let i = 0; i < n; i++) {
    const count = i + 1;
    const high = tall[i];
    const low = tall[i + 1];
    const block = count * (high - low);
    if (block <= k) {
      money += (BigInt(block) * BigInt(high + low + 1)) / 2n;
      k -= block;
    } else {
      const full = Math.floor(k / count);
      const rest = k % count;
      money += (BigInt(count * full) * BigInt(2 * high - full + 1)) / 2n + BigInt(rest) * BigInt(high - full);
      break;
    }
  }
  return money;
}

const n = data[0];
const k = data[1];
console.log(String(mostMoney(data.slice(2, 2 + n), k)));
