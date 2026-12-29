`n` pumps are listed in order, and each goes to one of two fitters, Meera or Kabir. Meera needs `a_i` minutes for pump `i`, and Kabir needs `b_i` minutes.

The fitters work at the same time, so neither waits for the other. If pump `i` (for `i > 1`) goes to a different fitter than pump `i - 1`, the fitter who gets pump `i` first reads notes, adding `s` minutes to **that fitter's** time. Pump `1` never needs reading.

A fitter's total is their pump times plus reading times. The job ends when both are done, so it takes the larger total.

**Choose a fitter for every pump so that the job ends as early as possible, and give that time.**

Write the function `earliestFinish(a, b, s)` (in Python and C: `earliest_finish`).
