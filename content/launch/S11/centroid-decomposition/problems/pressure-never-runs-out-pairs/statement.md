A drip network has `n` junctions joined by `n - 1` pipes, so there is exactly one route between any two junctions. Each pipe **changes the pressure** of water that passes through it by `w`: a long pipe loses pressure (`w < 0`), a booster pump adds some (`w > 0`). The change is the same in both directions.

A mobile pump starts water at junction `a` with pressure `s`. The water travels to junction `b`, pipe by pipe. The delivery **works** if the pressure is **never below 0** after any pipe on the way. Pressure exactly 0 is fine.

**Count the ordered pairs `(a, b)` with `a ≠ b` for which the delivery works.** `(a, b)` and `(b, a)` are counted separately.

Write the function `count_pairs(n, s, u, v, w)` (in C++, Java and JavaScript: `countPairs`). Pipe `i` joins `u[i]` and `v[i]` and changes the pressure by `w[i]`.
