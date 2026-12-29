Decide whether jumping around a circular array can lead to a loop that never changes direction. There are `n` halts, numbered `0` to `n - 1` in clockwise order. Each has a non-zero number `s`. From halt `i` you are sent `s` halts clockwise if `s` is positive, or `-s` halts anticlockwise if `s` is negative. After halt `n - 1` comes halt `0`.

A **one-way loop** is a set of halts visited again and again, such that:

- it has **more than one** halt, and
- every number in it has the **same sign**.

**Decide whether some starting halt leads to a one-way loop.** The path before the loop does not matter.

Write the function `hasOneWayLoop(step)` (in Python and C: `has_one_way_loop`) that returns true or false. Try to use only a constant amount of extra memory; you may change the array `step`.
