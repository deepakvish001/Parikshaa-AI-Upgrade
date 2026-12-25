A hostel has `n` students, numbered `1` to `n`. There are `m` pairs of **study partners**. A student may have many partners, one, or none.

Exactly one student will move out. All pairs of that student end. A student who had at least one partner before, and has none after this, is **left alone**.

**Find the student whose move leaves the most students alone, and how many are left alone.** If several students give the same largest number, take the smallest number.

Write the function `whoMoves(n, pairs)` (in Python and C: `who_moves`) that returns the student and the count.
