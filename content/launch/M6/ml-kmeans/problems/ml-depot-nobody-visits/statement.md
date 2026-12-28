A tea company moves its `k` depots in rounds. The program in the editor should follow the rules below. On most maps it does. On some maps a depot comes out as `nan`, and on some others two depots end on exactly the same spot. **Find what is wrong and repair `run_rounds(stalls, depots, rounds)`.**

The rules of one round, in this order:

1. Every stall goes to its nearest depot by squared distance, with the depots where they stand at the **start of the round**. If depots are equally near, the smallest depot index wins. Call the squared distance of stall $i$ to its depot $g_i$.
2. Every depot with at least one stall moves to the mean of its stalls.
3. Every depot with **no** stall, in increasing index order, moves onto the stall with the largest $g_i$ (on a tie, the smallest stall index). A stall can receive only one depot in a round, so the next such depot takes the next largest $g_i$.

In step 3 the values $g_i$ are those of step 1, and the stall still counts in the mean of its old depot in this round.

`stalls` is a float array of shape `(n, d)` and `depots` one of shape `(k, d)`. Do not change them. Return the depots after all rounds, shape `(k, d)`, and how many moves of step 3 were made in total.

Distances closer than `1e-9` count as equal, so that rounding never decides a tie. The program already does this.
