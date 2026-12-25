In the hostel cricket final, the scorer noted the runs of every over in a list `runs`.

The captain wants to cut the innings into **three phases**: the opening, the middle and the finish. Each phase is a block of one or more overs, in order, and every over belongs to exactly one phase.

A cut is **good** when the opening scored no more runs than the middle, and the middle scored no more runs than the finish.

**Count the good ways to cut the innings.** Two ways differ when some over falls in a different phase. Equal totals are allowed.

Write the function `countCuts(runs)` (in Python and C: `count_cuts`) that returns this count.
