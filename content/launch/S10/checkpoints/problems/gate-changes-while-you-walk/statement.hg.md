Sabse pehla minute `t ≤ E` batao jab Kabir usi gate par ho jahan us minute flight board ho rahi hai.

- `n` gates aur `m` two-way walkways; har gate reachable.
- Minute `0` par Kabir gate `s` par. **Har minute theek ek walkway** chalna hi hai. Wapas mud sakta hai, walkway dobara le sakta hai.
- `k` announcements: minute `from[i]` se flight `gate[i]` par, agle announcement tak. Aakhri tika rehta hai. Minute `E` ke baad boarding band.

**Aisa sabse pehla `t` batao.** Wo saare announcements jaanta hai aur raasta chun sakta hai. Namumkin ho to `-1`.

Function `earliestBoarding(n, edges, s, E, from, gate)` likho (Python aur C me: `earliest_boarding`).
