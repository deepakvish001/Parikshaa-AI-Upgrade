On Diwali night, the girls of Saraswati hostel put `n` diyas in a circle around their rangoli. The diyas are numbered `1` to `n` going **clockwise**, and after diya `n` comes diya `1` again. Diya `i` has a flame of height `h[i]`.

Meera starts at one diya and walks clockwise, one diya per step. She stops at the first diya whose flame is **strictly taller** than the flame she started from. A flame of the **same** height does not count.

**For every diya, print how many steps Meera walks before she stops.** If no diya in the whole circle is taller, she walks all the way round for nothing: print `-1` for that diya.

For example, with heights `6 2 7 2 5 3`, from the diya of height `5` she passes `3`, then reaches `6` (diya 1 again, across the start): 2 steps.

Write a function `stepsToTaller(h)` (in Python and C: `steps_to_taller`) that returns the answer for every diya. Use a **stack of indices**: a slow walk from every diya is too slow when `n` is `10^5`.
