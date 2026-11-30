const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function collectSubsequences(s, i, cur, found) {
  // Base case: every letter is decided; cur spells one subsequence.
  if (i === s.length) {
    if (cur.length > 0) found.add(cur.join("")); // the set keeps one copy of each word
    return;
  }
  // Skip s[i], then take it, and pop it after the call (backtrack).
  collectSubsequences(s, i + 1, cur, found);
  cur.push(s[i]);
  collectSubsequences(s, i + 1, cur, found);
  cur.pop();
}

const s = data[0];
const found = new Set();
collectSubsequences(s, 0, [], found);
// The default sort compares strings character by character: dictionary order for lowercase letters.
const order = Array.from(found).sort();
const count = order.length;
order.push(String(count));
process.stdout.write(order.join("\n") + "\n");
