A temple clock has `n` marks in a circle, numbered `0` to `n - 1`. Its single hand starts at mark `0`. The clockmaker picks a jump `k` from `1` to `n`. At every tick the hand moves `k` marks forward, going round the circle, and lights the mark where it lands. It runs for ever.

Festival day `i` needs at least `need_i` different marks to be lit.

**For every `need_i`, count the jumps `k` that light at least `need_i` different marks.**

Write the function `countJumps(n, need)` (in Python and C: `count_jumps`) that returns one count for each value of `need`, in the same order.
