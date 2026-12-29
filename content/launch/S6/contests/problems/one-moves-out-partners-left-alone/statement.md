**Find the student whose moving out leaves the most students alone, and how many are left alone.** If several students give the same largest number, take the smallest number.

- There are `n` students, numbered `1` to `n`, and `m` pairs of **study partners**. A student may have many partners, one, or none.
- Exactly one student moves out. All pairs of that student end.
- A student who had at least one partner before, and has none after this, is **left alone**.

Write `whoMoves(n, pairs)` (in Python and C: `who_moves`) that returns the student and the count.
