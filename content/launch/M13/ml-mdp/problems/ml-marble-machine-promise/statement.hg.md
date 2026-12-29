`settle_scores(P, R, gamma, close)` zeros se value iteration chalata hai. Iska vaada hai ki **har returned score true score se zyada se zyada `close` door hoga**, par ye vaada tootta hai:

- chhote `gamma` par scores sahi lagte hain; `gamma` 1 ke paas ho to `close` se kahin zyada galat, aur hamesha ek hi taraf;
- jab har pull points ghataaye, to chhote `gamma` par bhi scores galat hain.

**Galti dhundho aur theek karo.** `P` `(S, A, S)`: peg `s` par lever `a`, chance `P[s, a, s2]` se `s2` par le jaata hai. `R` `(S, A)`: `R[s, a]` points hain (negative bhi). Ek step baad ke points `gamma` guna gine jaate hain. True score hai

$$V(s) = \max_a \Big( R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2) \Big)$$

jahan $\gamma$ = `gamma`.

**Scores aur best levers return karo.** Best se 0.001 ke andar wale levers mein sabse chhota number do. Inputs ko mat badalna. Bahar wala program ise `close = 0.0000001` ke saath call karta hai.
