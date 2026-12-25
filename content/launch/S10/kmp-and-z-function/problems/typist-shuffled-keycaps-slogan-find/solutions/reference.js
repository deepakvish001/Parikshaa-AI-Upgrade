const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function codes(s) {
  const out = new Int32Array(s.length);
  const last = new Int32Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) {
    const x = s.charCodeAt(i);
    if (x <= 57) {
      out[i] = -1 - (x - 48);
    } else {
      const c = x - 97;
      out[i] = last[c] < 0 ? 0 : i - last[c];
      last[c] = i;
    }
  }
  return out;
}

// Return [number of places, 1-based start of the first one or -1].
function findSlogan(p, t) {
  const pat = codes(p), text = codes(t);
  const m = pat.length;
  const fail = new Int32Array(m + 1);
  let k = 0;
  for (let i = 1; i < m; i++) {
    const v = pat[i];
    while (k > 0 && pat[k] !== (v <= k ? v : 0)) k = fail[k];
    if (pat[k] === (v <= k ? v : 0)) k++;
    fail[i + 1] = k;
  }
  let total = 0, first = -1;
  k = 0;
  for (let i = 0; i < text.length; i++) {
    const v = text[i];
    while (k > 0 && pat[k] !== (v <= k ? v : 0)) k = fail[k];
    if (pat[k] === (v <= k ? v : 0)) k++;
    if (k === m) {
      total++;
      if (first < 0) first = i - m + 2;
      k = fail[k];
    }
  }
  return [total, first];
}

console.log(findSlogan(data[0], data[1]).join(" "));
