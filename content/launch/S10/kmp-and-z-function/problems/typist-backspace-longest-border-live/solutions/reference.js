const keys = require("fs").readFileSync(0, "utf8").trim();

// Return one reading for every key.
function meterReadings(keys) {
  const q = keys.length;
  const pi = new Int32Array(q + 1);
  const rows = new Int32Array(26 * (q + 1));
  const out = new Array(q);
  let len = 0;
  for (let i = 0; i < q; i++) {
    if (keys[i] === "<") {
      if (len > 0) len--;
    } else {
      const c = keys.charCodeAt(i) - 97;
      const at = 26 * len;
      if (len > 0) rows.copyWithin(at, 26 * pi[len], 26 * pi[len] + 26);
      else rows.fill(0, 0, 26);
      pi[len + 1] = rows[at + c];
      rows[at + c] = len + 1;
      len++;
    }
    out[i] = pi[len];
  }
  return out;
}

console.log(meterReadings(keys).join(" "));
