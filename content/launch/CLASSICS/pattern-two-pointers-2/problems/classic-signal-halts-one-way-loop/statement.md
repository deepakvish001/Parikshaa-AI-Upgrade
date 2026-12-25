A ring line runs around a group of villages. It has `n` halts, numbered `0` to `n - 1` in clockwise order. Each halt has a board with a non-zero number `s`. A trolley standing at halt `i` is sent `s` halts clockwise if `s` is positive, or `-s` halts anticlockwise if `s` is negative. After halt `n - 1` comes halt `0`.

A **one-way loop** is a set of halts that the trolley visits again and again, such that:

- it has **more than one** halt, and
- every board in it has the **same sign** (the trolley never turns around).

**Decide whether some starting halt leads to a one-way loop.** The path before the loop does not matter.

Write the function `hasOneWayLoop(step)` (in Python and C: `has_one_way_loop`) that returns true or false. Try to use only a constant amount of extra memory; you may change the array `step`.
