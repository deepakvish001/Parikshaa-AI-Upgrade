const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestShared(price, a, b) {
  let prev = new Int32Array(b.length + 1);
  let cur = new Int32Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    const value = price[a.charCodeAt(i - 1) - 97];
    for (let j = 1; j <= b.length; j++) {
      let top = Math.max(prev[j], cur[j - 1]);
      if (a[i - 1] === b[j - 1]) top = Math.max(top, prev[j - 1] + value);
      cur[j] = top;
    }
    [prev, cur] = [cur, prev];
  }
  return prev[b.length];
}

const price = data.slice(0, 26).map(Number);
console.log(bestShared(price, data[26], data[27]));
