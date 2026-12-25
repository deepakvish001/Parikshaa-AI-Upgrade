A clock tower has a dial with `m` marks, `0` to `m - 1`, and a row of `n` gears. Gear `i` has a number `e_i`. When the hand passes through gear `i`, a mark `v` becomes `v^{e_i}` modulo `m`. Here any number to the power `0`, also `0^0`, is `1` before the modulo.

The tower keeper does two kinds of work:

- type `1 i e`: replace gear `i`, so that its number is now `e`;
- type `2 l r x`: put the hand on mark `x` and send it through gears `l, l + 1, ..., r`, in this order.

**For every job of type 2, find the mark where the hand ends.** A job of type 2 does not change any gear.

Write the function `runGears(m, gears, jobs)` (in Python and C: `run_gears`) that returns the answers of the type 2 jobs in order.
