const data = require("fs").readFileSync(0, "utf8").trim();

// Return the number of different non-empty pieces of s.
function countPieces(s) {
  const n = s.length;
  const child = new Int32Array(((n * (n + 1)) / 2 + 1) * 26);
  let used = 1;
  for (let start = 0; start < n; start++) {
    let node = 0;
    for (let end = start; end < n; end++) {
      const at = node * 26 + s.charCodeAt(end) - 97;
      if (child[at] === 0) child[at] = used++;
      node = child[at];
    }
  }
  return used - 1;
}

console.log(countPieces(data));
