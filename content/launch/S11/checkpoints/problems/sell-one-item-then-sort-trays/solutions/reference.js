const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price has n prices. Return [trays, position of the sold item].
function bestSale(n, price) {
  const big = 2000000000;
  const low = new Array(n + 1).fill(big);
  const second = new Array(n + 1).fill(big);
  const where = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
      const value = price[i];
      low[i] = low[i + 1];
      second[i] = second[i + 1];
      where[i] = where[i + 1];
      if (value < low[i]) {
          second[i] = low[i];
          low[i] = value;
          where[i] = i;
      } else if (value < second[i]) {
          second[i] = value;
      }
  }
  const add = new Array(n + 1).fill(0);
  let top = 0, nextTop = 0, topAt = -1;
  for (let cut = 1; cut < n; cut++) {
      const value = price[cut - 1];
      if (value > top) {
          nextTop = top;
          top = value;
          topAt = cut - 1;
      } else if (value > nextTop) {
          nextTop = value;
      }
      const whole = top <= low[cut];
      // sold item on the left of the cut: positions 0 .. cut - 2
      if (whole) {
          add[0]++;
          add[cut - 1]--;
      } else if (nextTop <= low[cut] && topAt < cut - 1 && top > nextTop) {
          add[topAt]++;
          add[topAt + 1]--;
      }
      // sold item on the right of the cut: positions cut .. n - 1
      if (cut < n - 1) {
          if (whole) {
              add[cut]++;
              add[n]--;
          } else if (top <= second[cut] && second[cut] > low[cut]) {
              add[where[cut]]++;
              add[where[cut] + 1]--;
          }
      }
  }
  let best = -1, sold = 0, running = 0;
  for (let i = 0; i < n; i++) {
      running += add[i];
      if (running > best) {
          best = running;
          sold = i + 1;
      }
  }
  return [best + 1, sold];
}

console.log(bestSale(data[0], data.slice(1, 1 + data[0])).join(" "));
