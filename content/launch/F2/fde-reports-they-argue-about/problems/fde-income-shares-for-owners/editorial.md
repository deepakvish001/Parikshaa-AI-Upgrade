## Problem

**Turn each gym's income lines into whole percentages that add up to exactly 100, by a rule and not by hand.**

## Understand The Problem

Every rounded number on the slide is right on its own. Their sum is wrong, because each rounding throws away or adds a little. With 3 equal lines we lose a point. With 33.7, 33.7 and 32.6 we get 34 + 34 + 33 = 101.

Many people then add the difference to the biggest line. It works, but nobody can explain why membership got it, and with 7 lines it may receive 2 or 3 points.

> **Note:** A rule that you can say in one sentence saves more meetings than a better decimal. "The points go to those who lost most by cutting."

## Coming Up With The Solution

**Why this example?** Sample 2 has both hard cases. In Kothrud all 3 lines lost the same, so the tie-break decides. In Aundh all 4 lines lost 0.5 and 2 points are missing. `RANK` would call all 4 number 1 and give out 4 points: 102.

The steps: sum by line, total by gym, whole part with `/`, cut-off part with `%`, number the lines, then add 1 where the number is within the missing points.

Can a line need 2 extra points? No. Every line loses less than 1, so fewer points are missing than there are lines.

## Writing The Solution

In SQLite, dividing by 0 gives NULL. The `CASE` for a total of 0 returns 0 before that matters.

[[code-tabs]]

## Testing / Reflection

Check the control `SUM(pct) = 100` for each gym with money. Test 7 equal lines and a NULL amount. **Time complexity:** `O(B log B)` for `B` bills.
