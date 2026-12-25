const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a number, x a BigInt. Return the order as an array, or an empty array.
function xthOrder(n, x) {
  const top = 20;
  const ways = [[1n]];
  for (let m = 1; m <= top; m++) {
    const row = [BigInt(m) * ways[m - 1][0]];
    for (let f = 1; f <= m; f++) row.push(row[f - 1] - ways[m - 1][f - 1]);
    ways.push(row);
  }
  if (n <= top && ways[n][n] < x) return [];
  const used = new Uint8Array(n + 3);
  const order = [];
  let low = 1;
  for (let hook = 1; hook <= n; hook++) {
    const left = n - hook;
    let bell = 0;
    while (used[low]) low++;
    if (left > top) {
      bell = low;
      if (bell === hook) {
        bell++;
        while (used[bell]) bell++;
      }
    } else {
      const free = [];
      let later = 0;
      for (let b = low; b <= n; b++)
        if (!used[b]) {
          free.push(b);
          if (b > hook) later++;
        }
      for (const candidate of free) {
        if (candidate === hook) continue;
        bell = candidate;
        const block = ways[left][later - (candidate > hook ? 1 : 0)];
        if (x <= block) break;
        x -= block;
      }
    }
    used[bell] = 1;
    order.push(bell);
  }
  return order;
}

const order = xthOrder(Number(data[0]), BigInt(data[1]));
console.log(order.length ? order.join(" ") : "-1");
