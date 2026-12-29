For each `need_i`, count the jump sizes that light at least that many marks.

- A clock has `n` marks in a circle, `0` to `n - 1`. The hand starts at mark `0`.
- A jump `k` from `1` to `n` is picked. At every tick the hand moves `k` marks forward, round the circle, and lights the mark it lands on. It runs for ever.

**For every `need_i`, count the jumps `k` that light at least `need_i` different marks.**

Write the function `countJumps(n, need)` (in Python and C: `count_jumps`) that returns one count for each value of `need`, in the same order.
