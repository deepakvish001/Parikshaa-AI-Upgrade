Posts ke wo ordered pairs gino jinki rassi ground ke dono hisse kaafi bade chhodti hai.

- Ground **convex polygon** hai, kono par `n` posts, **counter-clockwise** `1` se `n`. Koi teen ek line par nahi.
- Rassi do alag posts `i` aur `j` ko jodti hai.
- **Aircraft part** ka border `i` se counter-clockwise (`i, i+1, ..., j`, `n` ke baad `1`) aur phir rassi. **Public part** baaki sab.
- Aircraft part ke area ka double kam se kam `P`, public part ka kam se kam `Q`. Fence ke saath wali rassi ek hisse ka area `0` chhodti hai.

**Dono shartein poori karne wale ordered pairs `(i, j)` gino.** `(i, j)` aur `(j, i)` alag hain.

Function `countRopes(x, y, p, q)` likho (Python aur C me: `count_ropes`).
