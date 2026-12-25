const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// returns the code, or null when there is none
function commonWord(p, q) {
  const n = p.length, m = q.length, w = m + 1, big = 1e9;
  const isLetter = (c) => c >= "a" && c <= "z";
  const f = new Int32Array((n + 1) * w);
  for (let i = n; i >= 0; i--) {
    const a = p[i] || "";
    for (let j = m; j >= 0; j--) {
      const b = q[j] || "";
      const k = i * w + j;
      let best = i === n && j === m ? 0 : big;
      if (a === "*") {
        best = Math.min(best, f[k + w]);
        if (b && b !== "*") best = Math.min(best, f[k + 1] + 1);
      }
      if (b === "*") {
        best = Math.min(best, f[k + 1]);
        if (a && a !== "*") best = Math.min(best, f[k + w] + 1);
      }
      if (a && b && a !== "*" && b !== "*" && (a === b || a === "?" || b === "?")) best = Math.min(best, f[k + w + 1] + 1);
      f[k] = best;
    }
  }
  if (f[0] >= big) return null;
  let word = "", here = [0];
  const seen = new Uint8Array(f.length);
  seen[0] = 1;
  for (let left = f[0]; left > 0; left--) {
    let letter = "{", ahead = [];
    for (let t = 0; t < here.length; t++) {
      const k = here[t], a = p[Math.floor(k / w)] || "", b = q[k % w] || "";
      if (a === "*" && f[k + w] === left && !seen[k + w]) { seen[k + w] = 1; here.push(k + w); }
      if (b === "*" && f[k + 1] === left && !seen[k + 1]) { seen[k + 1] = 1; here.push(k + 1); }
      if (!a || !b || (a === "*" && b === "*")) continue;
      if (isLetter(a) && isLetter(b) && a !== b) continue;
      const x = isLetter(a) ? a : isLetter(b) ? b : "a";
      const nxt = k + (a !== "*" ? w : 0) + (b !== "*" ? 1 : 0);
      if (f[nxt] !== left - 1) continue;
      if (x < letter) { letter = x; ahead = []; }
      if (x === letter) ahead.push(nxt);
    }
    word += letter;
    here = [];
    for (const k of ahead) if (!seen[k]) { seen[k] = 1; here.push(k); }
  }
  return word;
}

const answer = commonWord(words[0], words[1]);
if (answer === null) console.log(-1);
else console.log(answer.length + (answer ? "\n" + answer : ""));
