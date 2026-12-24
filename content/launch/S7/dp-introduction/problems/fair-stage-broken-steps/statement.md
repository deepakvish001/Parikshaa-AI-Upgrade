At the village fair, a dancer climbs from the ground to the stage. The stairs have `n` steps, numbered `1` to `n`, and step `n` is the stage. The ground is step `0`. In one move she goes up by 1, 2 or 3 steps. Some steps are broken, and she must never land on a broken step. She may jump over it.

**Count the different ways to reach step `n`.** Two ways are different if the lists of steps she lands on are different. Return the count modulo `1000000007`. If the stage cannot be reached, the count is `0`.

Write the function `stageWays(n, broken)` (in Python and C: `stage_ways`) that returns this count.
