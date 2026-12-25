const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestBatch(s, demand) {
  const enough = (c) => {
    let sold = 0;
    for (let day = 1; day <= demand.length; day++) {
      sold = Math.max(sold, (day - s) * c) + demand[day - 1];
      if (sold > day * c) return false;
    }
    return true;
  };
  let low = 0;
  let high = 0;
  for (const x of demand) high = Math.max(high, x);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (enough(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(smallestBatch(data[1], data.slice(2, 2 + data[0]))));
