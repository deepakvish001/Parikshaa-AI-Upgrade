A goldsmith school has a row of lamps. The string `s` shows them from left to right: `1` is lit and `0` is dark.

The night boy can **press** two lamps that stand next to each other, but only if **at least one of the two is lit**. A press changes both: a lit lamp goes dark and a dark lamp gets lit. He wants every lamp dark, with as few presses as possible.

**Find the fewest presses, and the number of different ways to do it with that many presses.** Two ways are different if at some step they press a different pair. The number of ways can be huge, so give it modulo `1000000007`. If the row can never be made dark, the answer is `-1`.

Write the function `darkPlan(s)` (in Python and C: `dark_plan`).
