## Problem

**Make all `n` bags hold the same number of letters in the fewest moves, or report that it cannot be done.**

```text
Input     Output
4         4
1 1 0 6
```

The total is 8, so each bag needs 2. The first three bags are short by 1, 1 and 2, and the last one has 4 too many. It passes one letter in each move, so 4 moves are needed.

## Understand The Problem

- A move may use many bags at once, but each bag gives at most one letter.
- A bag may receive from both neighbours in the same move.
- If the total does not divide by `n`, print `-1`.

> **Note:** The answer can be about 2.5 × 10^9, which is more than a 32-bit int holds.

## Coming Up With The Solution

### Example 1: five bags

Take 3, 0, 0, 7, 0. The total is 10, so each needs 2. The surplus of each bag is +1, -2, -2, +5, -2. The running sums across the cuts are 1, -1, -3 and 2. The biggest of them in size is 3. But the fourth bag has 5 too many, so the answer is 5.

**Why this example?** The cuts alone would say 3. The single full bag forces more.

### Brute force

Search every state reachable in one move, then in two, and so on. Each move has up to `3^n` choices, so this works only for a few small bags.

### Optimal

Let `target` be the total divided by `n`. Look at the cut after bag `i`. The left part has a surplus equal to the running sum of `load - target`, and that many letters must cross the cut. Only one letter can cross a cut in one direction per move from its single neighbouring bag, so we need at least that many moves. A bag with surplus `s` gives away at most one letter in each move, so we also need at least `s`. A shortage does not limit in this way, because a bag can receive two letters at once. Both bounds can be met together, so the answer is the largest of all of them.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-postbags-even-out-move-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using the size of the shortage like a surplus, or checking only the cuts.

**When items move in parallel, the answer is the worst bottleneck: the busiest cut or the busiest source.**
