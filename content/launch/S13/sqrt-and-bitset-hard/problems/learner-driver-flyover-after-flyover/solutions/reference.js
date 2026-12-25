const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// road[i][j] is "G", "F" or ".". Return [sum of trip lengths, pairs without a trip].
function learnerTrips(n, road) {
  const words = (n + 31) >> 5;
  const ground = new Int32Array(n * words), fly = new Int32Array(n * words);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (road[i][j] === "G") ground[i * words + (j >> 5)] |= 1 << (j & 31);
      if (road[i][j] === "F") fly[i * words + (j >> 5)] |= 1 << (j & 31);
    }
  }
  const bits = (x) => {
    x -= (x >>> 1) & 0x55555555;
    x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
    return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
  };
  let total = 0, missing = 0;
  const byGround = new Int32Array(words), byFly = new Int32Array(words);
  for (let s = 0; s < n; s++) {
    const free = new Int32Array(words), flown = new Int32Array(words);
    const seenFree = new Int32Array(words), seenFlown = new Int32Array(words), seen = new Int32Array(words);
    free[s >> 5] = seenFree[s >> 5] = seen[s >> 5] = 1 << (s & 31);
    let have = 1, length = 0, more = true;
    while (more && have < n) {
      length++;
      byGround.fill(0);
      byFly.fill(0);
      for (let w = 0; w < words; w++) {
        for (let x = free[w]; x !== 0; x &= x - 1) {
          const from = ((w << 5) + 31 - Math.clz32(x & -x)) * words;
          for (let y = 0; y < words; y++) {
            byGround[y] |= ground[from + y];
            byFly[y] |= fly[from + y];
          }
        }
        for (let x = flown[w]; x !== 0; x &= x - 1) {
          const from = ((w << 5) + 31 - Math.clz32(x & -x)) * words;
          for (let y = 0; y < words; y++) byGround[y] |= ground[from + y];
        }
      }
      let fresh = 0;
      more = false;
      for (let y = 0; y < words; y++) {
        free[y] = byGround[y] & ~seenFree[y];
        seenFree[y] |= free[y];
        flown[y] = byFly[y] & ~(seenFree[y] | seenFlown[y]);
        seenFlown[y] |= flown[y];
        const now = free[y] | flown[y];
        if (now !== 0) more = true;
        fresh += bits(now & ~seen[y]);
        seen[y] |= now;
      }
      total += length * fresh;
      have += fresh;
    }
    missing += n - have;
  }
  return [total, missing];
}

console.log(learnerTrips(Number(data[0]), data.slice(1)).join(" "));
