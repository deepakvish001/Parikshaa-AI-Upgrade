Wo sabse bhaara load `x` batao jisse porter phir bhi `T` time ke andar `k` dukaanein nipta sake.

- `n` stalls aur `m` two-way galiyan hain. Porter stall `1` se shuru karta hai.
- Gali `j`, `u[j]` aur `v[j]` ko jodti hai, `len[j]` minute leti hai, aur zyada se zyada `cap[j]` wazan ka bojh allow karti hai.
- Alag alag stalls par `s` dukaanein hain. Porter ko **koi bhi `k`** ek ek karke nipatani hain: stall `1` se dukaan tak `x` wazan lekar jaana, phir khaali stall `1` par lautna.
- **Bojh ke saath sirf `cap ≥ x` wali galiyan. Bina bojh ke har gali chalegi.**
- Kul chalne ka time zyada se zyada `T`.

**Sabse bada poora number `x ≥ 1` batao jiske liye ye ho sake.** `x = 1` bhi kaam na kare to jawab `-1` hai.

Function `largestLoad(n, k, T, shops, lanes)` likho (Python aur C me: `largest_load`), jahan har lane `u, v, len, cap` hai.
