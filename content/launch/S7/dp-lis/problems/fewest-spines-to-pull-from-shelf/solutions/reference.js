const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The smallest number of books to pull off.
function booksToPull(n, t) {
  const keep = new Array(n).fill(1);
  let longest = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++)
      if (t[j] <= t[i] && keep[j] + 1 > keep[i]) keep[i] = keep[j] + 1;
    longest = Math.max(longest, keep[i]);
  }
  return n - longest;
}

console.log(booksToPull(data[0], data.slice(1)));
