Your phone has a forecast of how much mobile data you will use on each of the next `n` days: `used[i]` MB on day `i`. A shop shows you many data packs, and you want to check each one.

A check is a pair `l x`: you buy a pack of `x` MB and start using it on the morning of day `l`. A day is **fully covered** if the pack has enough data left for the whole of that day's use.

**For every check, find how many days in a row are fully covered, starting from day `l`.** Count only days up to day `n`. If even day `l` needs more than `x`, the answer is `0`. Each check is separate and starts with a fresh pack.

Write the function `daysCovered(used, checks)` (in Python and C: `days_covered`) that returns one number for each check.
