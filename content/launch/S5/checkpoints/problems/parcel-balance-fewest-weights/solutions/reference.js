const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the answer for every parcel.
function fewestWeights(weights, parcels) {
  const best = new Map();
  const place = (i, total, used) => {
    if (i === weights.length) {
      const old = best.get(total);
      if (old === undefined || used < old) best.set(total, used);
      return;
    }
    place(i + 1, total, used);
    place(i + 1, total + weights[i], used + 1);
    place(i + 1, total - weights[i], used + 1);
  };
  place(0, 0, 0);
  return parcels.map((t) => (best.has(t) ? best.get(t) : -1));
}

const n = data[0];
console.log(fewestWeights(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
