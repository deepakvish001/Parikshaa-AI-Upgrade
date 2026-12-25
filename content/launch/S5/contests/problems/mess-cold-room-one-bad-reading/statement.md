The mess keeps food in a cold room. A thermometer there is read once every hour, and `temp[i]` is the reading of hour `i`.

The food inspector looks at runs of hours in a row. The thermometer sometimes misfires, so in each run she **may strike out at most one reading**. The run is **safe** if the readings that remain differ by at most `D`, that is, the highest minus the lowest is at most `D`.

**Count the safe runs.** Two runs are different if they start or end at different hours. The strike is chosen afresh for every run, and the number of ways to strike does not matter.

Write the function `safeRuns(n, D, temp)` (in Python and C: `safe_runs`) that returns the count.
