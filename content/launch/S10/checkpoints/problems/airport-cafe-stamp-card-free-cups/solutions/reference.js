const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t holds the visit days in order. Return how many cups are free.
function freeCups(t, k, d) {
  let free = 0;
  let opened = 0;
  let stamps = 0;
  for (const day of t) {
    if (stamps > 0 && day - opened >= d) stamps = 0;
    if (stamps === k) {
      free++;
      stamps = 0;
    } else {
      if (stamps === 0) opened = day;
      stamps++;
    }
  }
  return free;
}

console.log(String(freeCups(data.slice(3), data[1], data[2])));
