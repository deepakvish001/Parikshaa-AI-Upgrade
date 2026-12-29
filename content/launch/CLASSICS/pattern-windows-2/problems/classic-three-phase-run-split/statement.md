Count the ways to cut a list of runs into three blocks whose totals never go down. The list `runs` has the runs of every over.

The innings is cut into **three phases**: opening, middle and finish. Each phase is a block of one or more overs, in order, and every over belongs to exactly one phase.

A cut is **good** when the opening scored no more runs than the middle, and the middle no more than the finish.

**Count the good ways to cut the innings.** Two ways differ when some over falls in a different phase. Equal totals are allowed.

Write the function `countCuts(runs)` (in Python and C: `count_cuts`) that returns this count.
