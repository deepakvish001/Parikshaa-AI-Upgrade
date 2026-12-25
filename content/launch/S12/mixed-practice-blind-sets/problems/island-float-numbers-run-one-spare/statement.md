There are `n` islands. Island `1` is the main one, and every other island `i` sends its boat to one island `parent[i]` with a smaller number, so all boats finally reach island 1. Each island has one net float with a number painted on it, `a[i]`.

The keeper of island `v` collects the floats of `v` and of every island whose boats pass through `v`. He has **one spare float** on which he may paint any whole number, and he need not use it. He wants a **run**: floats whose numbers are `x, x+1, x+2, ...` with no number missing. Extra copies of a number do not help.

**For every island `v`, find the length of the longest run its keeper can make.** Each island's keeper is counted on his own; floats are not used up.

Write the function `longestRuns(n, a, parent)` (in Python and C: `longest_runs`) that returns the `n` lengths.
