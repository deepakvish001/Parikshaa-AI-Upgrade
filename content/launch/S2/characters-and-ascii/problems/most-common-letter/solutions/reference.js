let s = require("fs").readFileSync(0, "utf8").split("\n")[0];
if (s.endsWith("\r")) s = s.slice(0, -1);

const A = "a".charCodeAt(0);
const CAP_A = "A".charCodeAt(0);

// 26 boxes, one per letter. A capital is first turned into its small letter; other characters are skipped.
function letterCounts(s) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    let code = s.charCodeAt(i);
    if (code >= CAP_A && code < CAP_A + 26) code = code - CAP_A + A;
    if (code >= A && code < A + 26) cnt[code - A]++;
  }
  return cnt;
}

// The box with the biggest count; strict > keeps the earlier letter on a tie. -1 if every box is 0.
function bestIndex(cnt) {
  let best = -1;
  let bestCount = 0;
  for (let i = 0; i < 26; i++) {
    if (cnt[i] > bestCount) {
      best = i;
      bestCount = cnt[i];
    }
  }
  return best;
}

const cnt = letterCounts(s);
const b = bestIndex(cnt);
process.stdout.write(b === -1 ? "NONE\n" : String.fromCharCode(A + b) + " " + cnt[b] + "\n");
