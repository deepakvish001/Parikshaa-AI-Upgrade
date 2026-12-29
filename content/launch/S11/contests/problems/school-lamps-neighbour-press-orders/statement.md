A row of lamps is given by the string `s`: `1` is lit and `0` is dark.

You can **press** two neighbouring lamps only if **at least one of the two is lit**. A press changes both: a lit lamp goes dark and a dark lamp gets lit. Every lamp must end dark.

**Find the fewest presses, and the number of different ways to do it with that many presses.** Two ways are different if at some step they press a different pair. Give the number of ways modulo `1000000007`. If the row can never be made dark, the answer is `-1`.

Write the function `darkPlan(s)` (in Python and C: `dark_plan`).
