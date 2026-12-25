The clerk of a brick kiln writes one small letter for every truck trip of the season: the letter of the site the bricks went to. The result is one string `log` of length `n`.

A **run** is a string of letters that can be read in some trips that follow each other in the log. For a number `g`, a run is called a **habit** if it can be read at two places in the log such that the later place starts only after the earlier one has ended, with **at least `g` other trips between them**.

You get `q` numbers `g`. **For each one, count the different runs that are habits.** A run counts once, however many times it appears.

Write the function `countHabits(log, gaps)` (in Python and C: `count_habits`) that returns the `q` counts in order.
