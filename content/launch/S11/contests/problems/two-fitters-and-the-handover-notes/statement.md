A rocket factory must assemble `n` pumps. The pumps are written in a logbook in order, and each pump is given to one of two fitters, Meera or Kabir. Meera needs `a_i` minutes for pump `i`, and Kabir needs `b_i` minutes.

The two fitters work at separate benches at the same time, so neither ever waits for the other. But the logbook matters: if pump `i` (for `i > 1`) goes to a different fitter than pump `i - 1`, the fitter who gets pump `i` first reads the notes, which adds `s` minutes to **that fitter's** time. Pump `1` never needs reading.

A fitter's total is the sum of their pump times and reading times. The job ends when both totals are reached, so it takes the larger of the two.

**Choose a fitter for every pump so that the job ends as early as possible, and give that time.**

Write the function `earliestFinish(a, b, s)` (in Python and C: `earliest_finish`).
