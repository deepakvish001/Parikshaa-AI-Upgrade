`R`, `G`, `Y` aur `B` letters ki string `s` rang ke dots ki ek row hai. Tum aise do dots ka pair hata sakte ho jo **abhi ek doosre ke bagal** me hain:

- `RG` par `x` points;
- `GR` par `y` points.

Hatane ke baad row **judh** jaati hai: gap ke dono taraf ke dots padosi ban jaate hain. `Y` aur `B` dots kabhi nahi hatte, aur koi pair unke upar se nahi ban sakta. Tum kabhi bhi ruk sakte ho.

**Sabse zyada kul points print karo** (koi pair na hat sake to `0`).

`removePairs(s, a, b)` aur `bestPoints(s, x, y)` functions likho (Python aur C me: `remove_pairs`, `best_points`). Row me `5 · 10^5` dots ho sakte hain, isliye har baar hatane ke baad dobara dhoondhna bahut slow hai. Total `2^31` paar kar sakta hai: 64-bit integers use karo.
