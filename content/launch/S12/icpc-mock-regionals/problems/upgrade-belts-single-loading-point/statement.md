A factory has `n` stations and `m` conveyor belts. Belt `j` carries boxes **only from station `u_j` to station `v_j`**, and its motor has rating `w_j`.

You may buy one controller of power `P`. With it, **every** belt with `w_j ≤ P` can run in both directions. `P = 0` means that you buy nothing.

A station is a **good loading point** if a box put there can be sent to every station, using any number of belts.

**Find the smallest `P` for which at least one good loading point exists, and how many stations are good loading points with that `P`.** If no `P` is enough, print `-1`.

Write the function `cheapestPower(n, belts)` (in Python and C: `cheapest_power`) that returns `P` and the count, or `-1` and `0` when there is no answer.
