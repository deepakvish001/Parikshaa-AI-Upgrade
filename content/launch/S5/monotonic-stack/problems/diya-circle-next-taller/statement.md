`n` diyas stand in a circle, numbered `1` to `n` **clockwise**, and after diya `n` comes diya `1`. Diya `i` has flame height `h[i]`. Starting at a diya, walk clockwise one diya per step, and stop at the first flame **strictly taller** than the starting one. Equal height does not count.

**For every diya, print the number of steps, or `-1` if no diya is taller.**

For example, with heights `6 2 7 2 5 3`, from height `5` you pass `3` and reach `6` across the start: 2 steps.

Write a function `stepsToTaller(h)` (in Python and C: `steps_to_taller`) that returns the answer for every diya. Use a **stack of indices**: walking from every diya is too slow when `n` is `10^5`.
