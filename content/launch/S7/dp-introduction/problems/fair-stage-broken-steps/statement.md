Count the ways to climb to step `n` when some steps are broken.

The stairs have `n` steps numbered `1` to `n`, and step `n` is the stage. The ground is step `0`. In one move you go up by 1, 2 or 3 steps. You must never land on a broken step, but you may jump over it.

Two ways are different if the lists of steps you land on are different. If the stage cannot be reached, the count is `0`.

**Return the number of ways to reach step `n`, modulo `1000000007`.**

Write the function `stageWays(n, broken)` (in Python and C: `stage_ways`) that returns this count.
