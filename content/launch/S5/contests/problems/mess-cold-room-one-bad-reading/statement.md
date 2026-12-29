Count the runs of hours whose readings differ by at most `D` after striking out at most one.

`temp[i]` is the reading of hour `i`. In each run of hours in a row you **may strike out at most one reading**. The run is **safe** if the highest minus the lowest of the remaining readings is at most `D`.

**Return the number of safe runs.** Two runs are different if they start or end at different hours. The strike is chosen afresh for every run, and the number of ways to strike does not matter.

Write the function `safeRuns(n, D, temp)` (in Python and C: `safe_runs`).
