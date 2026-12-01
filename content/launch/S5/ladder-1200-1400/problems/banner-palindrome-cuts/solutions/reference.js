const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// True if s[lo..hi] reads the same from both ends.
function isMirror(s, lo, hi) {
  while (lo < hi) {
    if (s[lo] !== s[hi]) return false;
    lo++;
    hi--;
  }
  return true;
}

// pieces holds the pieces cut so far; they cover s[0..start-1].
function place(s, start, pieces, ways) {
  if (start === s.length) {
    ways.push(pieces.join(" "));
    return;
  }
  // Try the next piece s[start..end], the shortest first, so the ways come out in the asked order.
  for (let end = start; end < s.length; end++) {
    if (isMirror(s, start, end)) {
      pieces.push(s.slice(start, end + 1));
      place(s, end + 1, pieces, ways);
      pieces.pop(); // undo
    }
  }
}

function cutWays(s) {
  const ways = [];
  place(s, 0, [], ways);
  return ways;
}

const ways = cutWays(data[0]);
process.stdout.write(String(ways.length) + "\n" + ways.map((w) => w + "\n").join(""));
