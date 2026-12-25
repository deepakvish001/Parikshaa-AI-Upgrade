const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest hours until at least n people know.
function hoursToTell(n, s, k) {
  let known = s, hours = 0;
  while (known < n && known < k) {
    known *= 2;
    hours++;
  }
  if (known < n) hours += Math.ceil((n - known) / k);
  return hours;
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(hoursToTell(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]));
}
console.log(out.join("\n"));
