const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);

function countReadings(slip, lo, hi) {
  const ways = new Array(slip.length + 1).fill(0);
  ways[0] = 1;
  for (let i = 1; i <= slip.length; i++) {
    let total = 0;
    for (let size = 1; size <= 3 && size <= i; size++) {
      const piece = slip.slice(i - size, i);
      const value = Number(piece);
      if (piece[0] !== "0" && value >= lo && value <= hi) total += ways[i - size];
    }
    ways[i] = total % 1000000007;
  }
  return ways[slip.length];
}

console.log(countReadings(data[2], Number(data[0]), Number(data[1])));
