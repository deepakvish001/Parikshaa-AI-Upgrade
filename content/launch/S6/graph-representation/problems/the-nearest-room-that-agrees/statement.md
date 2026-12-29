**Count the pairs of partner classrooms.**

- There are `n` classrooms, numbered `1` to `n`, and `m` two-way corridors, each with a length. No two corridors join the same pair of rooms.
- Every class with at least one corridor **chooses one neighbouring class**: the one at the end of its **shortest** corridor. On equal lengths, it chooses the smallest room number.
- Two classes are partners only if **each one chooses the other**.

Write `mutualPairs(n, a, b, w)` (in Python and C: `mutual_pairs`). Corridor `i` joins `a[i]` and `b[i]` and has length `w[i]`.
