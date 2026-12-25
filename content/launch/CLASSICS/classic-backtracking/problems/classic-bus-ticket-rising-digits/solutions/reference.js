const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a string of digits. Return the largest number not above n with digits that never fall.
function risingTicket(n) {
  const d = n.split("").map(Number);
  let cut = d.length;
  for (let i = d.length - 1; i > 0; i--) {
    if (d[i - 1] > d[i]) {
      d[i - 1]--;
      cut = i;
    }
  }
  for (let i = cut; i < d.length; i++) d[i] = 9;
  return d.join("").replace(/^0+/, "");
}

console.log(data.slice(1).map(risingTicket).join("\n"));
