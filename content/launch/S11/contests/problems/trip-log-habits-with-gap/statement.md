A string `log` of length `n` has one small letter per truck trip.

A **run** is a string of letters that can be read in some consecutive trips. For a number `g`, a run is a **habit** if it can be read at two places such that the later place starts only after the earlier one has ended, with **at least `g` other trips between them**.

You get `q` numbers `g`. **For each one, count the different runs that are habits.** A run counts once, however many times it appears.

Write the function `countHabits(log, gaps)` (in Python and C: `count_habits`) that returns the `q` counts in order.
