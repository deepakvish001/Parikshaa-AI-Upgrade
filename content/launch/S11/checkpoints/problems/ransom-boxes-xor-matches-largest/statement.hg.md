Police ne `n` ransom drop boxes ek line me rakhe hain. Box `i` par seal number `a[i]` hai.

Officer lagataar boxes `l, l+1, ..., r` ki ek run leta hai. Run **check pass** karti hai agar uske saare seal numbers ka XOR us run ke sabse bade seal number ke barabar ho.

**Check pass karne wali runs gino.**

XOR bit-by-bit "exclusive or" hai (zyadatar languages me `^`). Jaise `3 ^ 1 ^ 2 = 0`.

Function `countRuns(n, a)` likho (Python aur C me: `count_runs`).
