const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries are [low, high, t] with low and high as BigInt
function countShows(m, a, b, queries) {
  const positions = Array.from({ length: m }, () => []);
  let x = a, y = b, period = 0;
  do {
    positions[x].push(period);
    period++;
    const z = (x + y) % m;
    x = y;
    y = z;
  } while (x !== a || y !== b);
  const size = BigInt(period);
  const upTo = (n, t) => {
    const spots = positions[t];
    const rest = Number(n % size);
    let low = 0, high = spots.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (spots[mid] < rest) low = mid + 1;
      else high = mid;
    }
    return (n / size) * BigInt(spots.length) + BigInt(low);
  };
  return queries.map(([low, high, t]) => upTo(high, t) - upTo(low - 1n, t));
}

const [m, a, b, q] = data.slice(0, 4).map(Number);
const queries = [];
for (let j = 0; j < q; j++) queries.push([BigInt(data[4 + 3 * j]), BigInt(data[5 + 3 * j]), Number(data[6 + 3 * j])]);
console.log(countShows(m, a, b, queries).join("\n"));
