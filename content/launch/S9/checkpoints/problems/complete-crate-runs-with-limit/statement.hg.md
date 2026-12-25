Ambulance store ke shelf par `n` crates ek line me hain. Supplies `b` tarah ki hain, number `0` se `b-1`. Crate `i` ko number `c[i]` batata hai: agar crate me supply `j` hai to `c[i]` ka bit `j` `1` hota hai.

Crew ek **run** uthata hai: kuch crates jo paas-paas hain. Run **sahi** hai agar `0` se `b-1` tak ki **har** supply `j` ke liye:

- run ke kam se kam `1` crate me supply `j` ho, aur
- run ke zyada se zyada `k` crates me supply `j` ho.

**Sahi runs gino.** Alag jagah ke runs alag gine jaate hain, chahe wo dikhne me ek jaise hon.

Function `countRuns(c, b, k)` likho (Python aur C me: `count_runs`).
