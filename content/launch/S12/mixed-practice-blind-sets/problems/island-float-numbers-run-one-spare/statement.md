**For every island `v`, find the length of the longest run that can be made from its floats and one spare.**

- There are `n` islands. Island `1` is the main one, and every other island `i` sends its boat to one island `parent[i]` with a smaller number. Each island has one float with a number `a[i]`.
- The keeper of island `v` collects the floats of `v` and of every island whose boats pass through `v`.
- The keeper has **one spare float** on which any whole number may be painted, and need not use it.
- A **run** is floats whose numbers are `x, x+1, x+2, ...` with no number missing. Extra copies of a number do not help.
- Each keeper is counted alone; floats are not used up.

Write the function `longestRuns(n, a, parent)` (in Python and C: `longest_runs`) that returns the `n` lengths.
