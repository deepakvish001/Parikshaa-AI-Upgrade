const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// speakers holds [x, y, r]. Return the number of milestones 0..length that hear one.
function heardPosts(length, speakers) {
  const spans = [];
  for (const [x, y, r] of speakers) {
    const room = BigInt(r) * BigInt(r) - BigInt(y) * BigInt(y);
    if (room < 0n) continue;
    let half = BigInt(Math.floor(Math.sqrt(Number(room))));
    while (half * half > room) half--;
    while ((half + 1n) * (half + 1n) <= room) half++;
    const low = Math.max(0, x - Number(half));
    const high = Math.min(length, x + Number(half));
    if (low <= high) spans.push([low, high]);
  }
  spans.sort((a, b) => a[0] - b[0]);
  let total = 0;
  let done = -1;
  for (const [low, high] of spans) {
    if (high > done) {
      total += high - Math.max(low - 1, done);
      done = high;
    }
  }
  return total;
}

const speakers = [];
for (let i = 2; i < data.length; i += 3) speakers.push([data[i], data[i + 1], data[i + 2]]);
console.log(heardPosts(data[1], speakers));
