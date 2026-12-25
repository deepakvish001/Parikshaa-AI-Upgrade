## Problem

**Cover every footbridge exactly once with the fewest walks in which the colour changes at every step.**

```text
Input   Output
4 4     1
1 2 R   1 4 1 2 3 4
2 3 W
3 4 R
4 2 W
```

Each lighthouse joins a red footbridge with a white one wherever it can. Only one footbridge at lighthouse 1 and one at lighthouse 2 stay single, and they are the two ends of one walk.

## Understand The Problem

- Every footbridge is used once in total.
- The colour rule holds only between neighbours in a round.
- A round is printed with its starting lighthouse, so its direction is clear.

> **Note:** A lighthouse with more red than white footbridges must hold at least that many round ends.

## Coming Up With The Solution

### Example 1: a walk and a loop

Take 1–2 red, 2–3 white, and a red and a white footbridge between 2 and 4. Pairing at lighthouse 2 may tie footbridge 1 with footbridge 2, and the two footbridges to 4 form a closed loop. Swap partners at 2: footbridge 1 goes with the white one to 4, and the red one from 4 goes on to footbridge 2. Now one walk covers all four.

**Why this example?** The loop is absorbed without adding any round end.

### Brute force

Search all orders of crossing, starting a new round when needed, and remember used sets. The number of sets is `2^m`.

### Optimal

At each lighthouse the difference between red and white counts is forced as round ends. So pair as many red with white as possible. Following partners splits the footbridges into walks and closed loops, and the walks already use the fewest ends. Only loops are wasteful. If two different groups meet at a lighthouse and one is a loop, swap the white partners of their two pairs: they become one group, with the same ends. Do this for every pair at every lighthouse, tracking groups with a union-find. A loop survives only if its whole connected part is balanced and contains no walk, and then it costs one round, which cannot be avoided.

## Writing The Solution

Read the input, call `nightRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-night-rounds-flags-must-run]]

The time complexity is O((n + m) α) and the extra space is O(n + m).

Common mistake: walking greedily and leaving loops that were never spliced back.

**Fix the forced ends first, then glue every loop to something it touches.**
