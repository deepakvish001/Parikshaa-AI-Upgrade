const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function possible(n, parent, who, price, bar) {
  const win = new Uint8Array(n + 1), open = new Uint8Array(n + 1);
  const need = new Int32Array(n + 1), totalNeed = new Int32Array(n + 1), least = new Int32Array(n + 1).fill(n + 1);
  const lost = new Int32Array(n + 1), cost = new Int32Array(n + 1);
  let total = 0;
  for (let v = n; v >= 1; v--) {
    if (who[v - 1] === "M") {
      win[v] = price[v] >= bar ? 1 : 0;
      need[v] = 1;
      total += win[v];
    } else if (who[v - 1] === "H") {
      win[v] = lost[v] === 0 ? 1 : 0;
      need[v] = totalNeed[v];
    } else {
      need[v] = least[v];
      win[v] = least[v] <= n ? 1 : 0;
    }
    if (v === 1) continue;
    const p = parent[v];
    if (win[v]) {
      totalNeed[p] += need[v];
      least[p] = Math.min(least[p], need[v]);
    } else {
      lost[p]++;
    }
  }
  if (win[1]) return true;
  open[1] = 1;
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    if (!open[p] || win[v] || (who[p - 1] === "H" && lost[p] > 1)) continue;
    const c = cost[p] + (who[p - 1] === "H" ? totalNeed[p] : 0);
    open[v] = 1;
    cost[v] = c;
    if (who[v - 1] === "M" && c < total) return true;
  }
  return false;
}

// parent and price are used from index 1; who[i - 1] is the letter of point i.
function bestPrice(n, parent, who, price) {
  const list = [];
  for (let v = 1; v <= n; v++) if (who[v - 1] === "M") list.push(price[v]);
  const values = Int32Array.from(list).sort();
  let lo = 0, hi = values.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (possible(n, parent, who, price, values[mid])) lo = mid;
    else hi = mid - 1;
  }
  return values[lo];
}

const n = Number(data[0]);
const parent = [0, 0, ...data.slice(1, n).map(Number)];
const who = data[n];
const price = [0, ...data.slice(n + 1, 2 * n + 1).map(Number)];
console.log(bestPrice(n, parent, who, price));
