## Problem

**Join neighbours by the lowest rank until nothing fits, fast enough for a very long row.**

```text
Input           Output
1               4
7 3 4           0 5 0 4
0 1 2 3 0 1 2
1 2
4 3
5 4
```

Rank 0 turns both 1 2 into 4, rank 1 turns 4 3 into 5, and rank 2 never finds its pair, so 0 5 0 4 is left.

## Understand The Problem

- Rank decides, not the place: a join on the far right may come first.
- Among places of one pair the left one goes first.
- A new symbol can only be part of rules with a higher rank.

> **Note:** The third point is why joining one place at a time gives the office's answer. While rank `r` is being used, no lower rank and no new place of rank `r` can appear.

## Coming Up With The Solution

### Example 1: a short roll

Row `a b c d`, ranks: `b c` 0, `a b` 1, `c d` 2. All three pairs wait. Rank 0 comes out: `a [bc] d`. Next `a b` comes out, but the place of `a` is now followed by `bc`: thrown away. Then `c d`: the place of `c` is gone, thrown away. The end is 3 symbols.

**Why this example?** Two of the three entries go false, one from each side of the join.

### Brute force

Reading the row for each rule costs up to 20,000 times 100,000 steps, two billion.

### Optimal

Put all known pairs in a heap by rank, then place. Take the smallest. If its place is alive and its pair still has that rank, join: the left place gets the new symbol, the right one is marked gone and the links jump over it. Add the pair on each side. Every join removes a symbol, so at most 3n entries are ever made.

## Writing The Solution

Read the input, call `merge_roll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: Marking nothing as gone. An old entry then finds the swallowed symbol and joins it again.

**Let old entries wait, and check them against the row only when they come out.**
