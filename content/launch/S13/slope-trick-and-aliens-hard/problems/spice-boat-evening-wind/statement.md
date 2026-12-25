Shaji sells cardamom from a boat on a long straight canal. Places on the canal are integers, one metre apart. The canal has no end on either side, so the boat can also be at a negative place.

The season has `n` days. On day `i` three things happen, in this order:

1. In the morning Shaji rows the boat by an integer number of metres, from `0` to `m[i]`, to the left or to the right.
2. In the evening the wind pushes the boat by an integer number of metres, from `0` to `d[i]`, to the left or to the right. Shaji cannot know this push before he rows. He sees it afterwards.
3. The market of the day is at place `a[i]`. Porters carry the sacks there, and Shaji pays `1` rupee for every metre between the boat and `a[i]`.

The boat stays there for the night. Shaji knows all `m`, `d` and `a` before the season starts.

For a starting place `s`, a total `T` is **sure** if Shaji can row in such a way that he pays at most `T` rupees in the whole season, **whatever the wind does**. **For each of the `q` starting places find the smallest sure total.**

Write the function `boatCosts(n, m, d, a, starts)` (in Python and C: `boat_costs`) that gives the answers in the order of the starting places.
