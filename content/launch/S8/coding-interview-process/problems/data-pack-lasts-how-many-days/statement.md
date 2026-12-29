For each query, find how many days in a row a data pack covers, starting from a given day.

On day `i` of the next `n` days you will use `used[i]` MB. A check is a pair `l x`: you buy a pack of `x` MB and start using it on the morning of day `l`. A day is **fully covered** if the pack has enough data left for the whole of that day's use.

**For every check, find how many days in a row are fully covered, starting from day `l`.** Count only days up to day `n`. If even day `l` needs more than `x`, the answer is `0`. Each check is separate and starts with a fresh pack.

Write the function `daysCovered(used, checks)` (in Python and C: `days_covered`) that returns one number for each check.
