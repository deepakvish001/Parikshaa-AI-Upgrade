A school has `n` classrooms, numbered `1` to `n`, and `m` corridors. A corridor joins two different rooms, can be walked both ways and has a length. No two corridors join the same pair of rooms.

For a group project, every class with at least one corridor **chooses one neighbouring class**: the one at the end of its **shortest** corridor. If several corridors have that shortest length, it chooses the smallest room number among them.

Two classes become partners only if **each one chooses the other**.

**Count the pairs of partners.**

Write the function `mutualPairs(n, a, b, w)` (in Python and C: `mutual_pairs`). Corridor `i` joins `a[i]` and `b[i]` and has length `w[i]`.
