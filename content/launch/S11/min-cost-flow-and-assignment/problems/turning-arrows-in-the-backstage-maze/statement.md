There are `n` rooms and `m` one-way passages; each may be walked only from room `u` to room `v`, and turning its arrow around costs `w` rupees. **Find the smallest total cost of turning signs so that every room is balanced.** If it cannot be done, the answer is `-1`.

A room is **balanced** when the number of arrows pointing into it equals the number pointing out of it.

Write the function `cheapestFlips(n, m, u, v, w)` (in Python and C: `cheapest_flips`) that returns this cost.
