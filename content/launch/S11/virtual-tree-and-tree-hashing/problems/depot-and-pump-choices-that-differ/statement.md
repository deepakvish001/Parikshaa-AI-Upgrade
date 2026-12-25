A village has `n` field junctions joined by `n - 1` farm tracks, so there is exactly one route between any two junctions. The tracks all look alike: only how they are joined matters.

The village will build a **seed depot** at one junction and a **field pump** at a **different** junction. Two choices `(depot, pump)` and `(depot', pump')` are **really the same** if the junctions can be renamed one to one so that tracks stay tracks, the depot goes to depot' and the pump goes to pump'. Otherwise they are different.

**How many really different choices are there?**

Write the function `countChoices(n, tracks)` (in Python and C: `count_choices`) that returns the number.
