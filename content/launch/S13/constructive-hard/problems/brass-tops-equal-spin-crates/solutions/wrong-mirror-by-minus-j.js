const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return k arrays with 2k weights each.
function equalCrates(k, a, d) {
  const crates = Array.from({ length: k }, () => []);
  let weight = a;
  for (let half = 0; half < 2; half++) {
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < k; j++) {
        const place = half === 0 ? j : k > 2 ? (k - j) % k : 1 - j;
        crates[(i + place) % k].push(weight);
        weight += d;
      }
    }
  }
  return crates;
}

console.log(equalCrates(data[0], data[1], data[2]).map((crate) => crate.join(" ")).join("\n"));
