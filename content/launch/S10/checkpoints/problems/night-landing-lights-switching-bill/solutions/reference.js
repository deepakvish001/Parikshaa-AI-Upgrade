const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// times: "HH:MM" strings. Return the smallest bill.
function cheapestNight(times, d, w) {
  const starts = times.map((t) => ((Number(t.slice(0, 2)) + 6) % 24) * 60 + Number(t.slice(3)));
  starts.sort((a, b) => a - b);
  let bill = w + d;
  for (let i = 1; i < starts.length; i++) {
    const step = starts[i] - starts[i - 1];
    bill += Math.min(step, d) + Math.min(Math.max(step - d, 0), w);
  }
  return bill;
}

console.log(String(cheapestNight(data.slice(3), Number(data[1]), Number(data[2]))));
