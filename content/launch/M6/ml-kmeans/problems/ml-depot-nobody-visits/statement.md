Repair a k-means program: on some maps a depot comes out as `nan`, on others two depots end on exactly the same spot. **Repair `run_rounds(stalls, depots, rounds)`.**

One round, in this order:

1. Every stall goes to its nearest depot by squared distance, with depots where they stand at the **start of the round** (tie: smallest depot index). Call stall $i$'s squared distance to its depot $g_i$.
2. Every depot with at least one stall moves to the mean of its stalls.
3. Every depot with **no** stall, in increasing index order, moves onto the stall with the largest $g_i$ (tie: smallest stall index). A stall can receive only one depot per round, so the next such depot takes the next largest $g_i$.

In step 3 the $g_i$ are those of step 1, and the stall still counts in the mean of its old depot this round.

`stalls` is a float array of shape `(n, d)`, `depots` one of shape `(k, d)`. Do not change them. **Return the depots** after all rounds, shape `(k, d)`, **and how many moves of step 3** were made in total. Distances closer than `1e-9` count as equal; the program already does this.
