const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the fewest one-letter moves from start to goal, or -1.
function minChanges(start, goal, words) {
  const unused = new Set(words);
  if (!unused.has(goal)) return -1;
  unused.delete(start);
  let level = [start];
  let moves = 0;
  while (level.length > 0) {
    moves++;
    const after = [];
    for (const word of level) {
      for (let i = 0; i < word.length; i++) {
        const head = word.slice(0, i), tail = word.slice(i + 1);
        for (let code = 97; code <= 122; code++) {
          const other = head + String.fromCharCode(code) + tail;
          if (unused.has(other)) {
            if (other === goal) return moves;
            unused.delete(other);
            after.push(other);
          }
        }
      }
    }
    level = after;
  }
  return -1;
}

console.log(minChanges(data[0], data[1], data.slice(3)));
