Pass a mark through a row of power gears, while gears get replaced.

A dial has marks `0` to `m - 1`, and there is a row of `n` gears. Gear `i` has a number `e_i`. Passing gear `i` turns mark `v` into `v^{e_i}` modulo `m`. Any number to the power `0`, also `0^0`, is `1` before the modulo.

Jobs:

- `1 i e`: gear `i` now has number `e`;
- `2 l r x`: start at mark `x` and pass through gears `l, l + 1, ..., r`, in this order.

**For every job of type 2, find the final mark.** A type 2 job changes no gear.

Write the function `runGears(m, gears, jobs)` (in Python and C: `run_gears`) that returns the answers of the type 2 jobs in order.
