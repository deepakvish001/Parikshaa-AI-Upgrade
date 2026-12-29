`n` junctions are joined by `n - 1` tracks into a tree. A **seed depot** goes at one junction and a **field pump** at a **different** one. **How many really different choices are there?**

Two choices `(depot, pump)` and `(depot', pump')` are **really the same** if the junctions can be renamed one to one so that tracks stay tracks, the depot goes to depot' and the pump goes to pump'.

Write the function `countChoices(n, tracks)` (in Python and C: `count_choices`) that returns the number.
