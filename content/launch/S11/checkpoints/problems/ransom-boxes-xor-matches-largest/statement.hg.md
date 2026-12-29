Check pass karne wali box runs gino.

- `n` boxes ek line me hain. Box `i` par seal number `a[i]` hai.
- Run boxes `l, l+1, ..., r` hai.
- Run **check pass** karti hai agar uske saare seal numbers ka XOR usme sabse bade seal number ke barabar ho.

XOR bit-by-bit "exclusive or" hai (zyadatar languages me `^`). Jaise `3 ^ 1 ^ 2 = 0`.

Function `countRuns(n, a)` likho (Python aur C me: `count_runs`). **Check pass karne wali runs ki ginti return karo.**
