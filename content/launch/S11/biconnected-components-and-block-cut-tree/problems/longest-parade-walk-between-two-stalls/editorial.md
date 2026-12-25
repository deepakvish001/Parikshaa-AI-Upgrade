## Problem

**Answer many questions about the longest walk without a repeated stall between two stalls.**

```text
Input   Output
5 5 4   9
1 2 3   9
2 3 4   1
3 1 5   10
3 4 2
4 5 1
1 2
1 4
4 5
1 5
```

In the first sample the only loop is stalls 1, 2, 3. Walking from 1 to 2 the long way uses the lanes of length 5 and 4.

## Understand The Problem

- Each lane lies in at most one loop, so the blocks are single lanes and simple loops.
- The walk has a choice only inside a loop: clockwise or the other way.
- Answers can be larger than 32 bits.

> **Note:** A walk that leaves a block can never return to it, so the blocks it crosses are fixed by the two ends.

## Coming Up With The Solution

### Example 1: a square and a tail

Take a loop 1, 2, 3, 4 with lengths 2, 3, 4, 10 and a lane from 3 to 5 of length 1. From 2 to 5 we need the longest way from 2 to 3: the direct lane gives 3, the other side gives 2 + 10 + 4 = 16. Then add 1, so the answer is 17.

**Why this example?** The longer arc is the one with more lanes and more length, and it is chosen without looking at the rest.

### Brute force

Search every walk without a repeated stall. A chain of loops doubles the number of walks at every loop, so it explodes.

### Optimal

Run one depth-first search. A back lane closes a loop, and the search depths give the loop length and each stall's position in it. Root at stall 1: every stall stores the longer arc to the stall where its block was entered, added to that stall's total. For a parade, climb to just below the lowest common stall. If the two climbers are in the same loop, join them by the longer arc between their positions. Otherwise subtract twice the common stall's total.

## Writing The Solution

Read the input, call `longestWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-parade-walk-between-tw-run]]

The time complexity is O(m + (n + q) log n) and the extra space is O(n log n + m).

Common mistake: always using totals up to the lowest common stall. When both sides enter one loop below it, the walk must join them inside that loop.

**In a cactus every block is decided alone, except where the two sides meet.**
