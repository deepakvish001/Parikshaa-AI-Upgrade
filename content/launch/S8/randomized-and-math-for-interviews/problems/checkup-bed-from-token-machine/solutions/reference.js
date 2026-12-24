const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the chosen beds, in order.
function drawBeds(m, n, tokens) {
  let group = 0;
  let whole = 1;
  while (whole < n) {
    whole *= m;
    group++;
  }
  const limit = whole - (whole % n);
  const beds = [];
  for (let first = 0; first + group <= tokens.length; first += group) {
    let value = 0;
    for (let i = first; i < first + group; i++) value = value * m + tokens[i] - 1;
    if (value < limit) beds.push((value % n) + 1);
  }
  return beds;
}

const beds = drawBeds(data[0], data[1], data.slice(3));
console.log(beds.length);
if (beds.length) console.log(beds.join(" "));
